// Exercise the real published branch in a disposable copy; never alter editorial files.
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, symlinkSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import matter from "gray-matter";
import { getArticles, articlePath, imagePath } from "../src/lib/blog/content.ts";
const fixture = mkdtempSync(join(tmpdir(),"automatizza-blog-publication-"));
let server;
try {
  for (const name of ["src", "content", "package.json", "package-lock.json", "next.config.ts", "next-env.d.ts", "tsconfig.json", "postcss.config.mjs"]) cpSync(name,join(fixture,name),{recursive:true});
  symlinkSync(resolve("node_modules"),join(fixture,"node_modules"),"dir");
  symlinkSync(resolve("public"),join(fixture,"public"),"dir");
  const articles = getArticles();
  const crm = articles.find(a=>a.slug==="crm-conectado-seguimiento-comercial");
  const historical = articles.find(a=>a.kind==="historico" && !a.image);
  assert.ok(historical, "include an image-free historical article in the isolated publication fixture");
  const selected = new Set([crm.slug, historical.slug]);
  // Normalize the fixture so this test remains useful after later editorial releases.
  for (const a of articles) {
    const filename=join(fixture,"content/blog",a.kind,`${a.slug}.md`);
    const parsed=matter(readFileSync(filename,"utf8"));
    writeFileSync(filename,matter.stringify(parsed.content,{...parsed.data,draft:!selected.has(a.slug),published:selected.has(a.slug),publishedAt:selected.has(a.slug)?"2026-11-24":null,migrationApproved:a.slug===historical.slug}));
  }
  const env={...process.env,VERCEL_ENV:"production",BLOG_REVIEW_ENABLED:"true",ANALYTICS_ENABLED:"false",CONTACT_FORM_ENABLED:"false"};
  const build=spawn(process.execPath,["node_modules/next/dist/bin/next","build","--webpack"],{cwd:fixture,env,stdio:"inherit"});
  assert.equal((await once(build,"exit"))[0],0);
  const socket=createServer();socket.listen(0,"127.0.0.1");await once(socket,"listening");const port=socket.address().port;await new Promise(r=>socket.close(r));
  server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port",String(port)],{cwd:fixture,env,stdio:["ignore","pipe","inherit"]});
  await new Promise((done,reject)=>{server.stdout.on("data",b=>{if(b.toString().includes("Ready"))done()});server.on("exit",()=>reject(new Error("Server stopped")))});
  const base=`http://127.0.0.1:${port}`;
  const index=await(await fetch(base+"/blog")).text();assert.ok(index.includes(crm.titulo));
  const r=await fetch(base+articlePath(crm));assert.equal(r.status,200);const html=await r.text();
  const ld=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(ld["@type"],"BlogPosting");assert.equal(ld.datePublished,"2026-11-24");assert.equal(ld.author.name,"María José López");assert.equal(ld.url,"https://automatizza.es"+articlePath(crm));assert.ok(html.includes('property="og:image"'));
  assert.equal((await fetch(base+imagePath(crm))).status,200);
  const optimized=await fetch(base+"/_next/image?url="+encodeURIComponent(imagePath(crm))+"&w=750&q=75");assert.equal(optimized.status,200);
  const sitemap=await(await fetch(base+"/sitemap.xml")).text();assert.ok(sitemap.includes(articlePath(crm)));
  const historicResponse = await fetch(base+articlePath(historical));
  assert.equal(historicResponse.status,200);
  const historicHtml = await historicResponse.text();
  const historicLd = JSON.parse(historicHtml.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(historicLd.datePublished,historical.fecha_original);
  assert.equal(historicLd.author.name,historical.autoria);
  assert.equal(historicLd.url,`https://automatizza.es${articlePath(historical)}`);
  assert.ok(!("image" in historicLd));
  assert.ok(!historicHtml.includes('property="og:image"'));
  assert.ok(!historicHtml.includes('name="twitter:image"'));
  assert.ok(historicHtml.includes('name="twitter:card" content="summary"'));
  assert.ok(historicHtml.includes(`rel="canonical" href="https://automatizza.es${articlePath(historical)}"`));
  assert.ok(historicHtml.includes('name="robots" content="index, follow"'));
  assert.ok(!/<img\b/.test(historicHtml.match(/<main[\s\S]*?<\/main>/)[0]));
  assert.ok(sitemap.includes(articlePath(historical)));
  for(const a of articles.filter(a=>!selected.has(a.slug))){assert.equal((await fetch(base+articlePath(a))).status,404);assert.ok(!sitemap.includes(articlePath(a)));assert.ok(!index.includes(a.titulo));}
  for (const path of ["/api/blog-images/null", "/migracion-automatizza-149.zip", "/docs/blog/referencias/README.md"]) assert.equal((await fetch(base+path)).status,404);
  assert.equal((await fetch(base+"/revision-blog")).status,404);
  console.log(`Publicación aislada: CRM y un histórico sin portada 200; SEO, fechas originales, sitemap y ausencia de imágenes ficticias correctos; otros ${articles.length-selected.size} artículos 404; revisión y archivos privados 404 en producción. Solo se modificó la copia temporal de prueba.`);
} finally {
  if(server && server.exitCode===null){const ended=once(server,"exit");server.kill("SIGTERM");await ended;}
  rmSync(fixture,{recursive:true,force:true});
}

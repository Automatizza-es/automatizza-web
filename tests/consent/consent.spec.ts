import { test, expect, type Page } from '@playwright/test';
const key = 'automatizza-cookie-consent';
const banner = (page: Page) => page.getByRole('complementary', { name: 'Preferencias de cookies' });
const snapshot = (page: Page) => page.evaluate((k) => { const analyticsWindow = window as Window & { dataLayer?: (Record<string, unknown> & { length?: number })[]; 'ga-disable-G-1Y94M3HZRB'?: boolean }; return ({ choice: JSON.parse(localStorage.getItem(k) ?? 'null'), script: !!document.querySelector('#automatizza-gtm'), disabled: analyticsWindow['ga-disable-G-1Y94M3HZRB'], pageViews: (analyticsWindow.dataLayer ?? []).filter(x => 'event' in x && x.event === 'automatizza_page_view').length }); }, key);
for (const choice of ['denied','granted']) {
 test(`real consent ${choice}: first visit, keyboard, persistence, projects, withdrawal`, async ({page,context}, info) => {
  const requests: {url:string;stage:string}[]=[];
  const errors:string[]=[];let stage='before';
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/googletagmanager|google-analytics/.test(r.url()))requests.push({url:r.url(),stage});});
  await page.goto('/proyectos/silos-spain');
  await expect(page.locator('main h1')).toHaveText('De procesos dispersos a una gestión conectada.');
  await expect(banner(page)).toBeVisible();
  for(const name of ['Rechazar cookies','Aceptar cookies','Configurar']){
   const b=page.getByRole('button',{name,exact:true});await expect(b).toBeVisible();await expect(b).toBeEnabled();
   await b.focus();await expect(b).toBeFocused();
   const box=await b.boundingBox();expect(box!.width).toBeGreaterThanOrEqual(44);expect(box!.height).toBeGreaterThanOrEqual(40);
  }
  await page.getByRole('button',{name:'Configurar',exact:true}).press('Enter');
  const dialog=page.getByRole('dialog',{name:'Preferencias de cookies'});
  await expect(dialog).toBeVisible();await expect(dialog.getByRole('checkbox',{name:'Google Analytics'})).not.toBeChecked();
  await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();
  expect(requests).toEqual([]);expect((await context.cookies()).filter(c=>c.name.startsWith('_ga'))).toEqual([]);
  const before=await snapshot(page);expect(before.choice).toBeNull();expect(before.script).toBe(false);
  stage=choice;
  await page.getByRole('button',{name:choice==='granted'?'Aceptar cookies':'Rechazar cookies',exact:true}).press('Enter');
  await expect(banner(page)).not.toBeVisible();
  await expect.poll(async()=> (await snapshot(page)).choice?.analytics).toBe(choice);
  if(choice==='granted'){
   await expect.poll(async()=>requests.some(r=>r.url.includes('googletagmanager.com/gtm.js'))).toBe(true);
   await expect.poll(async()=> (await snapshot(page)).pageViews).toBeGreaterThan(0);
   await expect.poll(async()=> (await context.cookies()).some(c=>c.name==='_ga')).toBe(true);
  } else {expect((await snapshot(page)).script).toBe(false);expect(requests).toEqual([]);}
  for(const [path,h1] of [['/proyectos/apc','Cada recogida registrada. Cada viaje bajo control.'],['/proyectos/la-factory-coworking','Un espacio compartido. Una gestión mucho más sencilla.']]){
   await page.locator(`main a[href="${path}"]`).click();await expect(page.locator('main h1')).toHaveText(h1);await expect(page.locator('main h1')).toBeVisible();await expect(banner(page)).not.toBeVisible();
  }
  await page.reload();await expect(page.locator('main h1')).toHaveText('Un espacio compartido. Una gestión mucho más sencilla.');
  await expect(page.getByRole('button',{name:'Configurar cookies',exact:true})).toBeVisible();await expect(banner(page)).not.toBeVisible();expect((await snapshot(page)).choice.analytics).toBe(choice);
  if(choice==='granted'){
   await page.getByRole('button',{name:'Configurar cookies',exact:true}).click();await expect(dialog).toBeVisible();
   await expect(dialog.getByRole('checkbox',{name:'Google Analytics'})).toBeChecked();stage='withdrawal';
   await dialog.getByRole('button',{name:'Rechazar analítica',exact:true}).click();
   await expect.poll(async()=> (await snapshot(page)).choice?.analytics).toBe('denied');await expect(page.getByRole('button',{name:'Configurar cookies',exact:true})).toBeVisible();
   expect((await snapshot(page)).script).toBe(false);expect((await context.cookies()).filter(c=>c.name.startsWith('_ga'))).toEqual([]);
  }else expect(requests).toEqual([]);
  expect(errors).toEqual([]);
  await info.attach('consent-network-stages',{body:JSON.stringify({requests:requests.map(r=>({origin:new URL(r.url).origin,path:new URL(r.url).pathname,stage:r.stage})),final:await snapshot(page),errors},null,2),contentType:'application/json'});
 });
}

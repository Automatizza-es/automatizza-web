import calculatorV3Messages from "./calculatorV3Messages";
import calculatorPhaseOneMessages from "./calculatorPhaseOneMessages";
import linkMessages from "./linkMessages";
import aiMessages from "./aiMessages";
import serviceMessages from "./serviceMessages";
import brandMessages from "./brandMessages";

const messages: Record<string, readonly [string, string, string]> = {
  ...brandMessages,
  ...linkMessages,
  ...calculatorPhaseOneMessages,
  ...calculatorV3Messages,
  "Calculadora": ["Calculator", "Calculateur", "Calculadora"],
  "Potencial anual estimado": ["Estimated annual potential", "Potentiel annuel estimé", "Potencial anual estimado"],
  "Introduce los datos y pulsa «Calcular mi ahorro potencial» para ver la estimación.": [
    "Enter your details and select ‘Calculate my potential savings’ to see the estimate.",
    "Saisissez vos données et cliquez sur « Calculer mes économies potentielles » pour voir l’estimation.",
    "Introduza os dados e selecione «Calcular a minha poupança potencial» para ver a estimativa."
  ],
  ...serviceMessages,
  ...aiMessages,
  "¿Cuánto tiempo se va en tareas que podrías automatizar?": ["How much time goes into tasks you could automate?", "Combien de temps consacrez-vous à des tâches que vous pourriez automatiser ?", "Quanto tempo dedica a tarefas que poderia automatizar?"],
  "Descubre cuánto tiempo podrías recuperar y qué valor tendría para tu empresa. Explora una estimación a tu medida.": ["Discover how much time you could reclaim and what it could be worth to your business. Explore an estimate tailored to you.", "Découvrez le temps que vous pourriez récupérer et sa valeur pour votre entreprise. Explorez une estimation adaptée à votre situation.", "Descubra quanto tempo poderia recuperar e que valor teria para a sua empresa. Explore uma estimativa à sua medida."],
  "Explorar la calculadora": ["Explore the calculator", "Explorer le calculateur", "Explorar a calculadora"],
  "Vista previa de la calculadora de Automatizza": ["Preview of the Automatizza calculator", "Aperçu du calculateur Automatizza", "Pré-visualização da calculadora da Automatizza"],
  "Volver a la portada": ["Back to the homepage", "Retour à l’accueil", "Voltar à página inicial"],
  "Calculadora de automatización": ["Automation calculator", "Calculateur d’automatisation", "Calculadora de automatização"],
  "Calculadora de automatización | Automatizza": ["Automation calculator | Automatizza", "Calculateur d’automatisation | Automatizza", "Calculadora de automatização | Automatizza"],
  "Estima el tiempo y el valor económico que podrías recuperar al automatizar tareas repetitivas de tu empresa.": ["Estimate the time and economic value you could reclaim by automating repetitive tasks in your business.", "Estimez le temps et la valeur économique que vous pourriez récupérer en automatisant les tâches répétitives de votre entreprise.", "Estime o tempo e o valor económico que poderia recuperar ao automatizar tarefas repetitivas da sua empresa."],
  "Introduce un coste por hora mayor que 0 y de hasta 500 €.": ["Enter an hourly cost greater than 0 and up to €500.", "Saisissez un coût horaire supérieur à 0 et inférieur ou égal à 500 €.", "Introduza um custo por hora superior a 0 e até 500 €."],
  "La tecnología debería adaptarse a ti.": [
    "Technology should adapt to you.",
    "La technologie devrait s’adapter à vous.",
    "A tecnologia deve adaptar-se a si."
  ],
  "No al revés.": [
    "Not the other way around.",
    "Pas l’inverse.",
    "Não o contrário."
  ],
  "Desarrollamos software a medida, automatizaciones e inteligencia artificial para empresas.": [
    "We develop bespoke software, automations and artificial intelligence for businesses.",
    "Nous développons des logiciels sur mesure, des automatisations et de l’intelligence artificielle pour les entreprises.",
    "Desenvolvemos software à medida, automatizações e inteligência artificial para empresas."
  ],
  "Menos tareas repetitivas.": [
    "Fewer repetitive tasks.",
    "Moins de tâches répétitives.",
    "Menos tarefas repetitivas."
  ],
  "Más": [
    "More",
    "Plus de",
    "Mais"
  ],
  "tiempo": [
    "time",
    "temps",
    "tempo"
  ],
  "para hacer crecer tu empresa.": [
    "to grow your business.",
    "pour développer votre entreprise.",
    "para fazer crescer a sua empresa."
  ],
  "Creamos aplicaciones y automatizaciones a medida que conectan procesos y simplifican tu día a día.": [
    "We build tailored applications and automations that connect processes and simplify your day-to-day work.",
    "Nous créons des applications et des automatisations sur mesure qui relient vos processus et simplifient votre quotidien.",
    "Criamos aplicações e automatizações à medida que ligam processos e simplificam o seu dia a dia."
  ],
  "Hablemos de tu proyecto": [
    "Let's talk about your project",
    "Parlons de votre projet",
    "Vamos falar do seu projeto"
  ],
  "Ver proyectos": [
    "View projects",
    "Voir les projets",
    "Ver projetos"
  ],
  "Automatización": [
    "Automation",
    "Automatisation",
    "Automatização"
  ],
  "Procesos que avanzan solos y menos trabajo manual.": [
    "Processes that move forward on their own, with less manual work.",
    "Des processus qui avancent seuls et moins de travail manuel.",
    "Processos que avançam sozinhos e menos trabalho manual."
  ],
  "Software a medida": [
    "Bespoke software",
    "Logiciel sur mesure",
    "Software à medida"
  ],
  "Herramientas diseñadas para la forma real de trabajar de tu empresa.": [
    "Tools designed around how your business actually works.",
    "Des outils conçus pour la façon dont votre entreprise travaille réellement.",
    "Ferramentas concebidas para a forma real de trabalhar da sua empresa."
  ],
  "Inteligencia artificial": [
    "Artificial intelligence",
    "Intelligence artificielle",
    "Inteligência artificial"
  ],
  "Extraer información de documentos, clasificar solicitudes y facilitar consultas": [
    "Extract information from documents, classify enquiries and make information easier to find",
    "Extraire les informations des documents, classer les demandes et faciliter les recherches",
    "Extrair informação de documentos, classificar pedidos e facilitar consultas"
  ],
  "Desarrollo web": [
    "Web development",
    "Développement web",
    "Desenvolvimento web"
  ],
  "Webs y experiencias digitales con diseño, rendimiento y estrategia.": [
    "Websites and digital experiences built with design, performance and strategy in mind.",
    "Des sites et des expériences numériques alliant design, performance et stratégie.",
    "Sites e experiências digitais com design, desempenho e estratégia."
  ],
  "QUÉ PODEMOS HACER POR TI": [
    "WHAT WE CAN DO FOR YOU",
    "CE QUE NOUS POUVONS FAIRE POUR VOUS",
    "O QUE PODEMOS FAZER POR SI"
  ],
  "De la idea a la solución.": [
    "From idea to solution.",
    "De l'idée à la solution.",
    "Da ideia à solução."
  ],
  "Automatización, software a medida, IA y desarrollo web para acompañar la forma real de trabajar de tu empresa.": [
    "Automation, bespoke software, AI and web development built around how your business really works.",
    "Automatisation, logiciel sur mesure, IA et développement web pour accompagner le fonctionnement réel de votre entreprise.",
    "Automatização, software à medida, IA e desenvolvimento web para acompanhar a forma real de trabalhar da sua empresa."
  ],
  "PROYECTOS REALES": [
    "REAL PROJECTS",
    "PROJETS CONCRETS",
    "PROJETOS REAIS"
  ],
  "Soluciones construidas para necesidades reales": [
    "Solutions built for real needs",
    "Des solutions conçues pour des besoins réels",
    "Soluções construídas para necessidades reais"
  ],
  "Cada proyecto parte de una necesidad concreta y se construye en función de cómo trabaja realmente cada empresa.": [
    "Every project starts with a specific need and is built around how each business actually works.",
    "Chaque projet répond à un besoin concret et se construit en fonction de la façon dont travaille chaque entreprise.",
    "Cada projeto parte de uma necessidade concreta e é desenvolvido em função da forma como cada empresa realmente trabalha."
  ],
  "CALCULADORA AUTOMATIZZA": [
    "AUTOMATIZZA CALCULATOR",
    "CALCULATEUR AUTOMATIZZA",
    "CALCULADORA AUTOMATIZZA"
  ],
  "¿Cuánto te cuesta no automatizar?": [
    "What does not automating cost you?",
    "Combien vous coûte l'absence d'automatisation ?",
    "Quanto custa não automatizar?"
  ],
  "Calcula cuánto te cuestan las tareas repetitivas de tu empresa y estima el tiempo y el valor económico que podrías recuperar al automatizarlas.": [
    "Calculate what repetitive tasks cost your business and estimate the time and potential value you could recover through automation.",
    "Calculez le coût des tâches répétitives pour votre entreprise et estimez le temps et la valeur potentielle que l'automatisation pourrait vous permettre de récupérer.",
    "Calcule quanto custam as tarefas repetitivas à sua empresa e estime o tempo e o valor económico que poderá recuperar ao automatizá-las."
  ],
  "Cuéntanos tu proyecto": [
    "Tell us about your project",
    "Parlez-nous de votre projet",
    "Conte-nos o seu projeto"
  ],
  "SOBRE AUTOMATIZZA": [
    "ABOUT AUTOMATIZZA",
    "À PROPOS D'AUTOMATIZZA",
    "SOBRE A AUTOMATIZZA"
  ],
  "Tecnología con los pies en el negocio.": [
    "Technology grounded in business.",
    "La technologie ancrée dans la réalité de l'entreprise.",
    "Tecnologia com os pés no negócio."
  ],
  "De necesidades reales": [
    "From real needs",
    "Des besoins réels",
    "De necessidades reais"
  ],
  "a soluciones que funcionan.": [
    "to solutions that work.",
    "aux solutions qui fonctionnent.",
    "a soluções que funcionam."
  ],
  "En Automatizza ayudamos a las pequeñas y medianas empresas a crecer con más capacidad y menos complejidad, poniendo a su alcance tecnología que les permita trabajar mejor, ser más competitivas y aprovechar mejor su tiempo.": [
    "At Automatizza, we help small and medium-sized businesses grow with more capacity and less complexity, making technology accessible so they can work better, be more competitive and make better use of their time.",
    "Chez Automatizza, nous aidons les petites et moyennes entreprises à se développer avec plus de capacités et moins de complexité, en mettant à leur portée une technologie qui leur permet de mieux travailler, d'être plus compétitives et de mieux utiliser leur temps.",
    "Na Automatizza, ajudamos as pequenas e médias empresas a crescer com mais capacidade e menos complexidade, colocando ao seu alcance tecnologia que lhes permita trabalhar melhor, ser mais competitivas e aproveitar melhor o seu tempo."
  ],
  "Trabajar mejor. Vivir mejor.": [
    "Work better. Live better.",
    "Mieux travailler. Mieux vivre.",
    "Trabalhar melhor. Viver melhor."
  ],
  "HABLEMOS": [
    "LET'S TALK",
    "PARLONS-EN",
    "VAMOS CONVERSAR"
  ],
  "¿Qué proceso de tu empresa podría funcionar mejor?": [
    "Which process in your business could work better?",
    "Quel processus de votre entreprise pourrait mieux fonctionner ?",
    "Que processo da sua empresa poderia funcionar melhor?"
  ],
  "No necesitas tenerlo todo definido. Cuéntanos tu idea y vemos cómo podemos ayudarte.": [
    "You don't need to have it all figured out. Tell us your idea and let's see how we can help.",
    "Vous n'avez pas besoin d'avoir tout défini. Parlez-nous de votre idée et voyons comment nous pouvons vous aider.",
    "Não precisa de ter tudo definido. Conte-nos a sua ideia e vamos ver como podemos ajudar."
  ],
  "¿Qué procesos de una pyme se pueden automatizar?": [
    "Which processes can an SME automate?",
    "Quels processus d'une PME peut-on automatiser ?",
    "Que processos de uma PME podem ser automatizados?"
  ],
  "Los procesos repetitivos que siguen reglas claras y requieren mover información entre personas, documentos o programas suelen ser buenos candidatos. Por ejemplo: registrar solicitudes, actualizar datos de clientes, preparar documentos, enviar avisos o hacer seguimientos. Las tareas que necesitan interpretar mensajes o documentos también pueden automatizarse en parte, con los controles adecuados.": [
    "Repetitive processes that follow clear rules and involve moving information between people, documents or software are usually good candidates. Examples include recording enquiries, updating customer data, preparing documents, sending notifications and following up. Tasks that involve interpreting messages or documents can also be partly automated, with appropriate controls.",
    "Les processus répétitifs qui suivent des règles claires et nécessitent de transmettre des informations entre personnes, documents ou logiciels sont généralement de bons candidats. Par exemple : enregistrer des demandes, mettre à jour les données clients, préparer des documents, envoyer des notifications ou assurer des suivis. Les tâches qui demandent d'interpréter des messages ou des documents peuvent aussi être partiellement automatisées, avec les contrôles appropriés.",
    "Os processos repetitivos que seguem regras claras e exigem a transferência de informação entre pessoas, documentos ou programas são, normalmente, bons candidatos. Por exemplo: registar pedidos, atualizar dados de clientes, preparar documentos, enviar avisos ou fazer acompanhamentos. As tarefas que exigem interpretar mensagens ou documentos também podem ser parcialmente automatizadas, com os controlos adequados."
  ],
  "¿Cómo saber si merece la pena automatizar un proceso?": [
    "How do we know whether a process is worth automating?",
    "Comment savoir si l'automatisation d'un processus en vaut la peine ?",
    "Como saber se vale a pena automatizar um processo?"
  ],
  "Conviene comparar el tiempo y los errores que genera actualmente con el coste de implantar y mantener la solución. También importa la frecuencia con la que se repite y las excepciones que hay que resolver. En una primera conversación gratuita y sin compromiso, podemos revisar vuestro caso y valorar por dónde empezar.": [
    "Compare the time and errors the process currently generates with the cost of implementing and maintaining a solution. How often it repeats and the exceptions that need handling also matter. In a free, no-obligation initial conversation, we can review your situation and consider where to start.",
    "Il convient de comparer le temps consacré au processus et les erreurs qu'il génère avec le coût de mise en place et de maintenance de la solution. Sa fréquence et les exceptions à traiter comptent également. Lors d'un premier échange gratuit et sans engagement, nous pouvons examiner votre situation et voir par où commencer.",
    "Convém comparar o tempo e os erros que o processo gera atualmente com o custo de implementar e manter a solução. Também importam a frequência com que se repete e as exceções que é necessário resolver. Numa primeira conversa gratuita e sem compromisso, podemos analisar o vosso caso e avaliar por onde começar."
  ],
  "¿Es necesario cambiar los programas que ya utiliza la empresa?": [
    "Will we need to change the software our business already uses?",
    "Faut-il changer les logiciels que l'entreprise utilise déjà ?",
    "É necessário mudar os programas que a empresa já utiliza?"
  ],
  "No necesariamente. Primero estudiamos las herramientas que ya utilizáis y sus posibilidades de conexión, para evitar introducir los mismos datos varias veces o trasladarlos manualmente. Si alguna herramienta no permite una integración fiable, os explicamos las alternativas antes de proponer un cambio.": [
    "Not necessarily. We first look at the tools you already use and how they can connect, to avoid entering the same information several times or transferring it manually. If a tool doesn't allow reliable integration, we explain the alternatives before proposing a change.",
    "Pas nécessairement. Nous étudions d'abord les outils que vous utilisez déjà et leurs possibilités de connexion, pour éviter de saisir plusieurs fois les mêmes données ou de les transférer manuellement. Si un outil ne permet pas une intégration fiable, nous vous expliquons les alternatives avant de proposer un changement.",
    "Não necessariamente. Primeiro, analisamos as ferramentas que já utilizam e as suas possibilidades de ligação, para evitar introduzir os mesmos dados várias vezes ou transferi-los manualmente. Se alguma ferramenta não permitir uma integração fiável, explicamos as alternativas antes de propor uma mudança."
  ],
  "¿Cuándo tiene sentido desarrollar una aplicación a medida?": [
    "When does a bespoke application make sense?",
    "Quand est-il pertinent de développer une application sur mesure ?",
    "Quando faz sentido desenvolver uma aplicação à medida?"
  ],
  "Cuando un proceso importante no queda bien resuelto con las herramientas disponibles y adaptarse a ellas obliga a duplicar trabajo o mantener demasiadas tareas manuales. Puede ser una aplicación para gestionar clientes y presupuestos, organizar reservas o registrar operaciones desde el móvil. En nuestros proyectos podéis ver ejemplos desarrollados para Silos Spain, APC Europe y La Factory Coworking.": [
    "When the available tools don't adequately support an important process, and adapting to them means duplicating work or keeping too many manual tasks. This could be an application for managing customers and quotes, organising bookings or recording operations on mobile. Our projects include examples developed for Silos Spain, APC Europe and La Factory Coworking.",
    "Lorsqu'un processus important n'est pas bien pris en charge par les outils disponibles et que s'y adapter oblige à effectuer le travail en double ou à conserver trop de tâches manuelles. Il peut s'agir d'une application pour gérer les clients et les devis, organiser des réservations ou enregistrer des opérations sur mobile. Nos projets présentent des exemples développés pour Silos Spain, APC Europe et La Factory Coworking.",
    "Quando um processo importante não fica bem resolvido com as ferramentas disponíveis e adaptar-se a elas obriga a duplicar trabalho ou a manter demasiadas tarefas manuais. Pode ser uma aplicação para gerir clientes e orçamentos, organizar reservas ou registar operações no telemóvel. Nos nossos projetos encontram exemplos desenvolvidos para a Silos Spain, a APC Europe e a La Factory Coworking."
  ],
  "¿Qué puede hacer un agente de IA por WhatsApp o teléfono?": [
    "What can an AI agent do over WhatsApp or the phone?",
    "Que peut faire un agent d'IA sur WhatsApp ou par téléphone ?",
    "O que pode fazer um agente de IA por WhatsApp ou telefone?"
  ],
  "Puede responder consultas habituales, recoger información, ayudar a gestionar citas o realizar acciones en las herramientas de la empresa, según las integraciones disponibles. Definimos qué información puede utilizar, qué acciones tiene permitidas y cuándo debe derivar la conversación a una persona. Su alcance depende del proceso y del nivel de supervisión que necesite.": [
    "It can answer common questions, collect information, help manage appointments or take actions in the business's tools, depending on the available integrations. We define which information it can use, which actions it may take and when to hand the conversation over to a person. Its scope depends on the process and the level of supervision required.",
    "Il peut répondre aux questions fréquentes, recueillir des informations, aider à gérer des rendez-vous ou effectuer des actions dans les outils de l'entreprise, selon les intégrations disponibles. Nous définissons les informations qu'il peut utiliser, les actions autorisées et les situations dans lesquelles il doit transférer la conversation à une personne. Son périmètre dépend du processus et du niveau de supervision nécessaire.",
    "Pode responder a perguntas habituais, recolher informação, ajudar a gerir marcações ou realizar ações nas ferramentas da empresa, consoante as integrações disponíveis. Definimos que informação pode utilizar, que ações tem permissão para realizar e quando deve encaminhar a conversa para uma pessoa. O seu alcance depende do processo e do nível de supervisão necessário."
  ],
  "¿Cuánto cuesta automatizar un proceso o desarrollar una aplicación a medida?": [
    "How much does it cost to automate a process or build a bespoke application?",
    "Combien coûte l'automatisation d'un processus ou le développement d'une application sur mesure ?",
    "Quanto custa automatizar um processo ou desenvolver uma aplicação à medida?"
  ],
  "Depende del alcance, las herramientas que haya que conectar y la complejidad del desarrollo. Una automatización concreta requiere un trabajo distinto al de una aplicación completa. Antes de presupuestar, revisamos el proceso y detallamos tanto el trabajo inicial como los posibles costes recurrentes de licencias, infraestructura y servicios externos.": [
    "It depends on the scope, the tools that need connecting and the complexity of the development. A specific automation involves different work from a complete application. Before preparing a quote, we review the process and detail both the initial work and potential recurring costs for licences, infrastructure and external services.",
    "Cela dépend du périmètre, des outils à connecter et de la complexité du développement. Une automatisation précise ne demande pas le même travail qu'une application complète. Avant de chiffrer le projet, nous examinons le processus et détaillons le travail initial ainsi que les éventuels coûts récurrents de licences, d'infrastructure et de services externes.",
    "Depende do âmbito, das ferramentas que é necessário ligar e da complexidade do desenvolvimento. Uma automatização específica exige um trabalho diferente do de uma aplicação completa. Antes de apresentar um orçamento, analisamos o processo e detalhamos tanto o trabalho inicial como os possíveis custos recorrentes de licenças, infraestrutura e serviços externos."
  ],
  "¿Se puede empezar automatizando un solo proceso?": [
    "Can we start by automating just one process?",
    "Peut-on commencer par automatiser un seul processus ?",
    "É possível começar por automatizar um único processo?"
  ],
  "Sí. Podemos empezar por una tarea concreta, comprobar cómo funciona en el día a día y ampliar la solución por fases. Esto permite ajustar lo necesario antes de incorporar otros procesos, sin abordar todos los cambios a la vez.": [
    "Yes. We can start with a specific task, see how it works in day-to-day use and expand the solution in stages. This lets us make adjustments before adding other processes, without tackling every change at once.",
    "Oui. Nous pouvons commencer par une tâche précise, observer son fonctionnement au quotidien et étendre la solution par étapes. Cela permet d'ajuster ce qui est nécessaire avant d'intégrer d'autres processus, sans tout changer en même temps.",
    "Sim. Podemos começar por uma tarefa concreta, verificar como funciona no dia a dia e alargar a solução por fases. Isto permite fazer os ajustes necessários antes de incorporar outros processos, sem abordar todas as mudanças de uma só vez."
  ],
  "PREGUNTAS FRECUENTES": [
    "FREQUENTLY ASKED QUESTIONS",
    "QUESTIONS FRÉQUENTES",
    "PERGUNTAS FREQUENTES"
  ],
  "Antes de empezar": [
    "Before we begin",
    "Avant de commencer",
    "Antes de começar"
  ],
  "Lo repetitivo, resuelto.": [
    "Repetitive work, taken care of.",
    "Le répétitif, c'est réglé.",
    "O repetitivo, resolvido."
  ],
  "Los datos de tus documentos se registran automáticamente, sin copiar ni pegar.": [
    "Data from your documents is recorded automatically, without copying and pasting.",
    "Les données de vos documents sont enregistrées automatiquement, sans copier-coller.",
    "Os dados dos seus documentos são registados automaticamente, sem copiar e colar."
  ],
  "Que nada se quede atrás.": [
    "Nothing left behind.",
    "Pour ne rien laisser de côté.",
    "Que nada fique para trás."
  ],
  "Cada solicitud llega a quien corresponde, con las tareas y el seguimiento organizados.": [
    "Every request reaches the right person, with tasks and follow-up organised.",
    "Chaque demande arrive à la bonne personne, avec les tâches et le suivi organisés.",
    "Cada pedido chega à pessoa certa, com as tarefas e o acompanhamento organizados."
  ],
  "Todo conectado.": [
    "Everything connected.",
    "Tout est connecté.",
    "Tudo ligado."
  ],
  "Conectamos las herramientas que ya utilizas.": [
    "We connect the tools you already use.",
    "Nous connectons les outils que vous utilisez déjà.",
    "Ligamos as ferramentas que já utiliza."
  ],
  "Proveedor": [
    "Supplier",
    "Fournisseur",
    "Fornecedor"
  ],
  "Nº factura": [
    "Invoice no.",
    "N° de facture",
    "N.º da fatura"
  ],
  "Fecha": [
    "Date",
    "Date",
    "Data"
  ],
  "Importe": [
    "Amount",
    "Montant",
    "Montante"
  ],
  "De tus documentos a datos registrados automáticamente": [
    "From your documents to automatically recorded data",
    "De vos documents aux données enregistrées automatiquement",
    "Dos seus documentos aos dados registados automaticamente"
  ],
  "Documentos de origen": [
    "Source documents",
    "Documents sources",
    "Documentos de origem"
  ],
  "factura.pdf": [
    "invoice.pdf",
    "facture.pdf",
    "fatura.pdf"
  ],
  "pedido.pdf": [
    "order.pdf",
    "commande.pdf",
    "encomenda.pdf"
  ],
  "solicitud.pdf": [
    "request.pdf",
    "demande.pdf",
    "pedido.pdf"
  ],
  "Extrayendo datos…": [
    "Extracting data…",
    "Extraction des données…",
    "A extrair dados…"
  ],
  "Datos registrados": [
    "Recorded data",
    "Données enregistrées",
    "Dados registados"
  ],
  "Estado": [
    "Status",
    "Statut",
    "Estado"
  ],
  "Registrada": [
    "Recorded",
    "Enregistrée",
    "Registada"
  ],
  "Solicitud recibida": [
    "Request received",
    "Demande reçue",
    "Pedido recebido"
  ],
  "Responsable asignado": [
    "Owner assigned",
    "Responsable désigné",
    "Responsável atribuído"
  ],
  "Seguimiento programado": [
    "Follow-up scheduled",
    "Suivi programmé",
    "Acompanhamento agendado"
  ],
  "Cliente atendido": [
    "Customer assisted",
    "Client pris en charge",
    "Cliente atendido"
  ],
  "Personas y equipos coordinados para atender cada solicitud": [
    "People and teams coordinated to handle every request",
    "Des personnes et des équipes coordonnées pour traiter chaque demande",
    "Pessoas e equipas coordenadas para tratar cada pedido"
  ],
  "Equipos trabajando y colaborando en una oficina de dos plantas.": [
    "Teams working and collaborating in a two-storey office.",
    "Des équipes travaillent et collaborent dans des bureaux sur deux niveaux.",
    "Equipas a trabalhar e a colaborar num escritório de dois pisos."
  ],
  "Seguimiento de una solicitud": [
    "Request follow-up",
    "Suivi d'une demande",
    "Acompanhamento de um pedido"
  ],
  "Formulario": [
    "Form",
    "Formulaire",
    "Formulário"
  ],
  "Email": [
    "Email",
    "E-mail",
    "Email"
  ],
  "Archivos": [
    "Files",
    "Fichiers",
    "Ficheiros"
  ],
  "Leads": [
    "Leads",
    "Prospects",
    "Potenciais clientes"
  ],
  "Clientes": [
    "Customers",
    "Clients",
    "Clientes"
  ],
  "Proyectos": [
    "Projects",
    "Projets",
    "Projetos"
  ],
  "Facturación": [
    "Invoicing",
    "Facturation",
    "Faturação"
  ],
  "Tareas": [
    "Tasks",
    "Tâches",
    "Tarefas"
  ],
  "Automatizza conecta tus fuentes de información y la distribuye donde hace falta": [
    "Automatizza connects your information sources and sends it where it's needed",
    "Automatizza connecte vos sources d'information et la distribue là où il le faut",
    "A Automatizza liga as suas fontes de informação e distribui-a onde é necessária"
  ],
  "Fuentes de información": [
    "Information sources",
    "Sources d'information",
    "Fontes de informação"
  ],
  "Automatizza, núcleo que conecta y distribuye la información": [
    "Automatizza, the hub that connects and distributes information",
    "Automatizza, le noyau qui connecte et distribue l'information",
    "Automatizza, o núcleo que liga e distribui a informação"
  ],
  "Información disponible en cada destino": [
    "Information available at each destination",
    "Information disponible à chaque destination",
    "Informação disponível em cada destino"
  ],
  "EN LA PRÁCTICA": [
    "IN PRACTICE",
    "EN PRATIQUE",
    "NA PRÁTICA"
  ],
  "Cuando todo fluye.": [
    "When everything flows.",
    "Quand tout devient fluide.",
    "Quando tudo flui."
  ],
  "Menos trabajo manual, equipos mejor coordinados y herramientas que trabajan juntas.": [
    "Less manual work, better coordinated teams and tools that work together.",
    "Moins de travail manuel, des équipes mieux coordonnées et des outils qui fonctionnent ensemble.",
    "Menos trabalho manual, equipas mais coordenadas e ferramentas que trabalham em conjunto."
  ],
  "Demostraciones de automatización": [
    "Automation demonstrations",
    "Démonstrations d'automatisation",
    "Demonstrações de automatização"
  ],
  "Personas implicadas": [
    "People involved",
    "Personnes concernées",
    "Pessoas envolvidas"
  ],
  "Horas al día por persona": [
    "Hours per day per person",
    "Heures par jour et par personne",
    "Horas por dia e por pessoa"
  ],
  "Días laborables al mes": [
    "Working days per month",
    "Jours ouvrés par mois",
    "Dias úteis por mês"
  ],
  "Tiempo que podrías liberar": [
    "Time you could free up",
    "Temps que vous pourriez libérer",
    "Tempo que poderá libertar"
  ],
  "Parte de esas horas que podrías recuperar para dedicar a lo que siempre acabas dejando para después.": [
    "The share of those hours you could recover for the things you keep putting off.",
    "La part de ces heures que vous pourriez récupérer pour ce que vous remettez toujours à plus tard.",
    "Parte dessas horas que poderá recuperar para dedicar ao que acaba sempre por deixar para depois."
  ],
  "Estimación": [
    "Estimate",
    "Estimation",
    "Estimativa"
  ],
  "Coste de tareas repetitivas": [
    "Cost of repetitive tasks",
    "Coût des tâches répétitives",
    "Custo das tarefas repetitivas"
  ],
  "Coste medio por hora": [
    "Average hourly cost",
    "Coût horaire moyen",
    "Custo médio por hora"
  ],
  "Valor potencial anual": [
    "Potential annual value",
    "Valeur annuelle potentielle",
    "Valor potencial anual"
  ],
  "Horas recuperables al año": [
    "Recoverable hours per year",
    "Heures récupérables par an",
    "Horas recuperáveis por ano"
  ],
  "Comparación mensual": [
    "Monthly comparison",
    "Comparaison mensuelle",
    "Comparação mensal"
  ],
  "Coste mensual de las tareas": [
    "Monthly task cost",
    "Coût mensuel des tâches",
    "Custo mensal das tarefas"
  ],
  "Valor mensual recuperable": [
    "Recoverable monthly value",
    "Valeur mensuelle récupérable",
    "Valor mensal recuperável"
  ],
  "Con esta hipótesis, tu equipo podría recuperar": [
    "With this assumption, your team could recover",
    "Avec cette hypothèse, votre équipe pourrait récupérer",
    "Com esta hipótese, a sua equipa poderá recuperar"
  ],
  "horas al año": [
    "hours per year",
    "heures par an",
    "horas por ano"
  ],
  ", con un valor potencial de": [
    ", with a potential value of",
    ", pour une valeur potentielle de",
    ", com um valor potencial de"
  ],
  ". El cálculo anual supone": [
    ". The annual calculation assumes",
    ". Le calcul annuel suppose",
    ". O cálculo anual pressupõe"
  ],
  "12 meses con la misma carga de trabajo": [
    "12 months with the same workload",
    "12 mois avec la même charge de travail",
    "12 meses com a mesma carga de trabalho"
  ],
  "Estimación orientativa, no ahorro garantizado.": [
    "Indicative estimate, not guaranteed savings.",
    "Estimation indicative, sans garantie d'économies.",
    "Estimativa indicativa, não uma poupança garantida."
  ],
  "El valor del tiempo recuperado no equivale necesariamente a una reducción de gastos. El ahorro efectivo dependerá de cómo se reorganice el trabajo y de los costes de implantación, mantenimiento y licencias, no incluidos en el cálculo.": [
    "The value of recovered time does not necessarily mean lower expenses. Actual savings depend on how work is reorganised and on implementation, maintenance and licence costs, which are not included in this calculation.",
    "La valeur du temps récupéré ne correspond pas nécessairement à une réduction des dépenses. Les économies réelles dépendront de la réorganisation du travail et des coûts de mise en place, de maintenance et de licences, non inclus dans le calcul.",
    "O valor do tempo recuperado não equivale necessariamente a uma redução de despesas. A poupança efetiva dependerá da reorganização do trabalho e dos custos de implementação, manutenção e licenças, não incluídos no cálculo."
  ],
  "Servicios": [
    "Services",
    "Services",
    "Serviços"
  ],
  "Sobre Automatizza": [
    "About Automatizza",
    "À propos d'Automatizza",
    "Sobre a Automatizza"
  ],
  "Contacto": [
    "Contact",
    "Contact",
    "Contacto"
  ],
  "Automatizza, inicio": [
    "Automatizza, home",
    "Automatizza, accueil",
    "Automatizza, início"
  ],
  "Navegación principal": [
    "Main navigation",
    "Navigation principale",
    "Navegação principal"
  ],
  "Hablemos": [
    "Let's talk",
    "Parlons-en",
    "Vamos falar"
  ],
  "Navegación móvil": [
    "Mobile navigation",
    "Navigation mobile",
    "Navegação móvel"
  ],
  "Navegación del pie": [
    "Footer navigation",
    "Navigation de pied de page",
    "Navegação do rodapé"
  ],
  "Aviso legal": [
    "Legal notice",
    "Mentions légales",
    "Aviso legal"
  ],
  "Política de privacidad": [
    "Privacy policy",
    "Politique de confidentialité",
    "Política de privacidade"
  ],
  "Política de cookies": [
    "Cookie policy",
    "Politique de cookies",
    "Política de cookies"
  ],
  "Soluciones digitales para procesos reales": [
    "Digital solutions for real processes",
    "Des solutions numériques pour des processus réels",
    "Soluções digitais para processos reais"
  ],
  "Revisa los campos indicados antes de enviar.": [
    "Check the highlighted fields before sending.",
    "Vérifiez les champs indiqués avant l'envoi.",
    "Reveja os campos assinalados antes de enviar."
  ],
  "No se ha podido confirmar el envío. Inténtalo de nuevo más tarde.": [
    "We couldn't confirm your message was sent. Please try again later.",
    "Nous n'avons pas pu confirmer l'envoi. Veuillez réessayer plus tard.",
    "Não foi possível confirmar o envio. Tente novamente mais tarde."
  ],
  "Prueba enviada. Revisa el buzón de contacto de Automatizza.": [
    "Test sent. Check Automatizza's contact inbox.",
    "Test envoyé. Vérifiez la boîte de contact d'Automatizza.",
    "Teste enviado. Verifique a caixa de entrada de contacto da Automatizza."
  ],
  "Mensaje enviado. Gracias por contarnos qué te gustaría mejorar.": [
    "Message sent. Thank you for telling us what you'd like to improve.",
    "Message envoyé. Merci de nous avoir expliqué ce que vous aimeriez améliorer.",
    "Mensagem enviada. Obrigado por nos contar o que gostaria de melhorar."
  ],
  "No se ha podido confirmar el envío. El texto sigue aquí para que puedas volver a intentarlo.": [
    "We couldn't confirm your message was sent. Your text is still here so you can try again.",
    "Nous n'avons pas pu confirmer l'envoi. Votre texte reste ici pour vous permettre de réessayer.",
    "Não foi possível confirmar o envio. O texto continua aqui para poder tentar novamente."
  ],
  "Formulario de contacto": [
    "Contact form",
    "Formulaire de contact",
    "Formulário de contacto"
  ],
  "Modo de prueba local: el email se envía de verdad. Usa solo datos ficticios. El formulario publicado sigue desactivado y la política está pendiente de revisión.": [
    "Local test mode: a real email will be sent. Use fictitious data only. The public form remains disabled and the policy is awaiting review.",
    "Mode de test local : un véritable e-mail sera envoyé. Utilisez uniquement des données fictives. Le formulaire public reste désactivé et la politique est en attente de révision.",
    "Modo de teste local: o email é enviado de verdade. Utilize apenas dados fictícios. O formulário publicado continua desativado e a política está pendente de revisão."
  ],
  "Nombre": [
    "Name",
    "Nom",
    "Nome"
  ],
  "¿En qué podemos ayudarte?": [
    "How can we help?",
    "Comment pouvons-nous vous aider ?",
    "Em que podemos ajudar?"
  ],
  "Cuéntanos qué proceso te gustaría mejorar, qué tarea te quita demasiado tiempo o qué problema quieres resolver.": [
    "Tell us which process you'd like to improve, which task takes up too much time or which problem you'd like to solve.",
    "Dites-nous quel processus vous aimeriez améliorer, quelle tâche vous prend trop de temps ou quel problème vous souhaitez résoudre.",
    "Conte-nos que processo gostaria de melhorar, que tarefa lhe ocupa demasiado tempo ou que problema quer resolver."
  ],
  "Por ejemplo: gestionamos los presupuestos manualmente y perdemos mucho tiempo copiando información entre herramientas…": [
    "For example: we manage quotes manually and spend too much time copying information between tools…",
    "Par exemple : nous gérons les devis manuellement et perdons beaucoup de temps à copier des informations entre plusieurs outils…",
    "Por exemplo: gerimos os orçamentos manualmente e perdemos muito tempo a copiar informação entre ferramentas…"
  ],
  "Deja este campo vacío": [
    "Leave this field empty",
    "Laissez ce champ vide",
    "Deixe este campo vazio"
  ],
  "Confirmo que uso solo datos ficticios y quiero enviar una prueba técnica.": [
    "I confirm that I am using fictitious data only and want to send a technical test.",
    "Je confirme utiliser uniquement des données fictives et vouloir envoyer un test technique.",
    "Confirmo que utilizo apenas dados fictícios e quero enviar um teste técnico."
  ],
  "He leído y acepto la": [
    "I have read and accept the",
    "J'ai lu et j'accepte la",
    "Li e aceito a"
  ],
  "política de privacidad": [
    "privacy policy",
    "politique de confidentialité",
    "política de privacidade"
  ],
  "y consiento el tratamiento de mis datos para responder a mi consulta.": [
    "and consent to my data being processed to respond to my enquiry.",
    "et consens au traitement de mes données pour répondre à ma demande.",
    "e consinto o tratamento dos meus dados para responder ao meu pedido."
  ],
  "Esta prueba no registra consentimiento real.": [
    "This test does not record real consent.",
    "Ce test n'enregistre pas de consentement réel.",
    "Este teste não regista consentimento real."
  ],
  "Consultar el borrador de privacidad": [
    "Read the draft privacy policy",
    "Consulter le projet de politique de confidentialité",
    "Consultar o rascunho da política de privacidade"
  ],
  "Responsable:": [
    "Controller:",
    "Responsable du traitement :",
    "Responsável:"
  ],
  "pendiente de identificar en el borrador": [
    "to be identified in the draft",
    "à identifier dans le projet",
    "por identificar no rascunho"
  ],
  "Finalidad:": [
    "Purpose:",
    "Finalité :",
    "Finalidade:"
  ],
  "atender tu consulta.": [
    "responding to your enquiry.",
    "répondre à votre demande.",
    "responder ao seu pedido."
  ],
  "Base:": [
    "Legal basis:",
    "Base juridique :",
    "Fundamento:"
  ],
  "consentimiento o medidas precontractuales solicitadas por ti.": [
    "consent or pre-contractual steps you have requested.",
    "consentement ou mesures précontractuelles demandées par vous.",
    "consentimento ou diligências pré-contratuais solicitadas por si."
  ],
  "Destinatarios:": [
    "Recipients:",
    "Destinataires :",
    "Destinatários:"
  ],
  "proveedores de alojamiento y correo": [
    "hosting and email providers",
    "prestataires d'hébergement et de messagerie",
    "fornecedores de alojamento e email"
  ],
  "detallados en la política": [
    "listed in the policy",
    "détaillés dans la politique",
    "indicados na política"
  ],
  "pendientes de validar en la política": [
    "awaiting verification in the policy",
    "à valider dans la politique",
    "pendentes de validação na política"
  ],
  "Derechos:": [
    "Rights:",
    "Droits :",
    "Direitos:"
  ],
  "acceso, rectificación y supresión, entre otros, en": [
    "including access, rectification and erasure, at",
    "notamment l'accès, la rectification et l'effacement, à",
    "acesso, retificação e apagamento, entre outros, em"
  ],
  ". No te añadiremos a listas comerciales.": [
    ". We won't add you to marketing lists.",
    ". Nous ne vous ajouterons à aucune liste commerciale.",
    ". Não o adicionaremos a listas comerciais."
  ],
  "El formulario no está disponible temporalmente. Puedes escribirnos por email.": [
    "The form is temporarily unavailable. You can contact us by email.",
    "Le formulaire est temporairement indisponible. Vous pouvez nous écrire par e-mail.",
    "O formulário está temporariamente indisponível. Pode contactar-nos por email."
  ],
  "El envío está desactivado mientras revisamos y completamos la política de privacidad. Puedes escribirnos por email.": [
    "Sending is disabled while we review and complete the privacy policy. You can contact us by email.",
    "L'envoi est désactivé pendant la révision et la finalisation de la politique de confidentialité. Vous pouvez nous écrire par e-mail.",
    "O envio está desativado enquanto revemos e completamos a política de privacidade. Pode contactar-nos por email."
  ],
  "Enviar mensaje": [
    "Send message",
    "Envoyer le message",
    "Enviar mensagem"
  ],
  "Necesitas JavaScript para usar el formulario. Puedes escribirnos por email.": [
    "JavaScript is required to use this form. You can contact us by email.",
    "JavaScript est nécessaire pour utiliser ce formulaire. Vous pouvez nous écrire par e-mail.",
    "Precisa de JavaScript para utilizar o formulário. Pode contactar-nos por email."
  ],
  "Preferencias de cookies": [
    "Cookie preferences",
    "Préférences de cookies",
    "Preferências de cookies"
  ],
  "Cookies": [
    "Cookies",
    "Cookies",
    "Cookies"
  ],
  "Utilizamos cookies de Google Analytics para entender cómo se usa nuestra web, solo si las aceptas. Puedes rechazarlas y seguir navegando. Guardamos tu elección para recordarla.": [
    "We use Google Analytics cookies to understand how our website is used, only if you accept them. You can reject them and keep browsing. We store your choice to remember it.",
    "Nous utilisons des cookies de Google Analytics pour comprendre l'utilisation de notre site, uniquement si vous les acceptez. Vous pouvez les refuser et continuer à naviguer. Nous conservons votre choix pour le mémoriser.",
    "Utilizamos cookies do Google Analytics para compreender como o nosso site é utilizado, apenas se os aceitar. Pode rejeitá-los e continuar a navegar. Guardamos a sua escolha para a recordar."
  ],
  "Vista de prueba local: no envía datos a Google.": [
    "Local test preview: no data is sent to Google.",
    "Aperçu de test local : aucune donnée n'est envoyée à Google.",
    "Pré-visualização de teste local: não envia dados para a Google."
  ],
  "Prueba local de Tag Assistant: solo al aceptar se cargará Google y se enviarán datos reales de navegación. La analítica pública sigue desactivada.": [
    "Local Tag Assistant test: Google will load and real navigation data will be sent only after acceptance. Public analytics remains disabled.",
    "Test local de Tag Assistant : Google ne sera chargé et les données de navigation réelles envoyées qu'après acceptation. Les statistiques publiques restent désactivées.",
    "Teste local do Tag Assistant: só após aceitar será carregada a Google e enviados dados reais de navegação. A análise pública continua desativada."
  ],
  "Rechazar cookies": [
    "Reject cookies",
    "Refuser les cookies",
    "Rejeitar cookies"
  ],
  "Aceptar cookies": [
    "Accept cookies",
    "Accepter les cookies",
    "Aceitar cookies"
  ],
  "Configurar": [
    "Settings",
    "Configurer",
    "Configurar"
  ],
  "Configurar cookies": [
    "Cookie settings",
    "Configurer les cookies",
    "Configurar cookies"
  ],
  "Las necesarias recuerdan tu elección. La analítica es opcional y puedes cambiarla cuando quieras.": [
    "Necessary cookies remember your choice. Analytics is optional and you can change your choice at any time.",
    "Les cookies nécessaires mémorisent votre choix. Les statistiques sont facultatives et vous pouvez modifier votre choix à tout moment.",
    "Os cookies necessários recordam a sua escolha. A análise estatística é opcional e pode alterá-la quando quiser."
  ],
  "Necesarias": [
    "Necessary",
    "Nécessaires",
    "Necessários"
  ],
  "Siempre activas": [
    "Always active",
    "Toujours actifs",
    "Sempre ativos"
  ],
  "Prueba local de Tag Assistant con Google real. Publicidad siempre denegada.": [
    "Local Tag Assistant test using real Google services. Advertising always denied.",
    "Test local de Tag Assistant avec les services réels de Google. Publicité toujours refusée.",
    "Teste local do Tag Assistant com serviços reais da Google. Publicidade sempre rejeitada."
  ],
  "Consultar la política de cookies": [
    "Read the cookie policy",
    "Consulter la politique de cookies",
    "Consultar a política de cookies"
  ],
  "Rechazar analítica": [
    "Reject analytics",
    "Refuser les statistiques",
    "Rejeitar análise estatística"
  ],
  "Guardar preferencias": [
    "Save preferences",
    "Enregistrer les préférences",
    "Guardar preferências"
  ],
  "Cerrar": [
    "Close",
    "Fermer",
    "Fechar"
  ],
  "Tu navegador no puede reproducir este vídeo.": [
    "Your browser cannot play this video.",
    "Votre navigateur ne peut pas lire cette vidéo.",
    "O seu navegador não consegue reproduzir este vídeo."
  ],
  "Ver la grabación": [
    "Watch the recording",
    "Voir l'enregistrement",
    "Ver a gravação"
  ],
  "Dashboard del CRM: solicitudes, contactos, oportunidades y presupuestos": [
    "CRM dashboard: enquiries, contacts, opportunities and quotes",
    "Tableau de bord CRM : demandes, contacts, opportunités et devis",
    "Painel do CRM: pedidos, contactos, oportunidades e orçamentos"
  ],
  "Espacio personal de La Factory: salas, próximas reservas y tarifa": [
    "La Factory personal space: rooms, upcoming bookings and plan",
    "Espace personnel de La Factory : salles, réservations à venir et forfait",
    "Área pessoal da La Factory: salas, próximas reservas e plano"
  ],
  "Todos los proyectos": [
    "All projects",
    "Tous les projets",
    "Todos os projetos"
  ],
  "Áreas del proyecto": [
    "Project areas",
    "Domaines du projet",
    "Áreas do projeto"
  ],
  "Datos de demostración": [
    "Demo data",
    "Données de démonstration",
    "Dados de demonstração"
  ],
  "El reto y la solución": [
    "The challenge and the solution",
    "Le défi et la solution",
    "O desafio e a solução"
  ],
  "El reto": [
    "The challenge",
    "Le défi",
    "O desafio"
  ],
  "La solución": [
    "The solution",
    "La solution",
    "A solução"
  ],
  "El proyecto por dentro": [
    "Inside the project",
    "Au cœur du projet",
    "O projeto por dentro"
  ],
  "La tecnología, en su contexto.": [
    "Technology in context.",
    "La technologie dans son contexte.",
    "A tecnologia, no seu contexto."
  ],
  "Tu próximo proyecto": [
    "Your next project",
    "Votre prochain projet",
    "O seu próximo projeto"
  ],
  "Todo empieza por entender cómo trabajas.": [
    "It all starts with understanding how you work.",
    "Tout commence par comprendre votre façon de travailler.",
    "Tudo começa por compreender como trabalha."
  ],
  "Otros proyectos": [
    "Other projects",
    "Autres projets",
    "Outros projetos"
  ],
  "Sigue explorando": [
    "Keep exploring",
    "Continuez à découvrir",
    "Continue a explorar"
  ],
  "Volver a Proyectos": [
    "Back to projects",
    "Retour aux projets",
    "Voltar aos projetos"
  ],
  "Proyectos destacados": [
    "Featured projects",
    "Projets à découvrir",
    "Projetos em destaque"
  ],
  "Ver proyecto": [
    "View project",
    "Voir le projet",
    "Ver projeto"
  ],
  "¡Hola Laura!": [
    "Hello Laura!",
    "Bonjour Laura !",
    "Olá, Laura!"
  ],
  "Viajas con esta matrícula: 4821-KLM": [
    "Your vehicle registration: 4821-KLM",
    "Votre immatriculation : 4821-KLM",
    "A matrícula da sua viatura: 4821-KLM"
  ],
  "Añadir Recogida": [
    "Add collection",
    "Ajouter une collecte",
    "Adicionar recolha"
  ],
  "455,0 KILOS": [
    "455.0 KILOGRAMS",
    "455,0 KILOS",
    "455,0 QUILOS"
  ],
  "Inicio": [
    "Home",
    "Accueil",
    "Início"
  ],
  "Todos los Via…": [
    "All trips…",
    "Tous les trajets…",
    "Todas as viagens…"
  ],
  "Direcciones": [
    "Addresses",
    "Adresses",
    "Moradas"
  ],
  "Usuarios": [
    "Users",
    "Utilisateurs",
    "Utilizadores"
  ],
  "Recogida en curso": [
    "Collection in progress",
    "Collecte en cours",
    "Recolha em curso"
  ],
  "Recogida validada": [
    "Collection validated",
    "Collecte validée",
    "Recolha validada"
  ],
  "Reservar": [
    "Book",
    "Réserver",
    "Reservar"
  ],
  "Mis reservas": [
    "My bookings",
    "Mes réservations",
    "As minhas reservas"
  ],
  "Eventos": [
    "Events",
    "Événements",
    "Eventos"
  ],
  "Mis paquetes": [
    "My parcels",
    "Mes colis",
    "As minhas encomendas"
  ],
  "Incidencias": [
    "Issues",
    "Incidents",
    "Ocorrências"
  ],
  "Perfil": [
    "Profile",
    "Profil",
    "Perfil"
  ],
  "Tu tarifa actual": [
    "Your current plan",
    "Votre forfait actuel",
    "O seu plano atual"
  ],
  "Octubre de 2026": [
    "October 2026",
    "Octobre 2026",
    "Outubro de 2026"
  ],
  "disponibles de 20 h": [
    "available out of 20 h",
    "disponibles sur 20 h",
    "disponíveis de 20 h"
  ],
  "4 h utilizadas este mes": [
    "4 h used this month",
    "4 h utilisées ce mois-ci",
    "4 h utilizadas este mês"
  ],
  "Registrar paquete": [
    "Register parcel",
    "Enregistrer un colis",
    "Registar encomenda"
  ],
  "¿Ha llegado un paquete para alguien? Avísale en un momento.": [
    "Has a parcel arrived for someone? Let them know in a moment.",
    "Un colis est arrivé pour quelqu'un ? Prévenez la personne en un instant.",
    "Chegou uma encomenda para alguém? Avise essa pessoa num instante."
  ],
  "¿Algo no funciona?": [
    "Something not working?",
    "Quelque chose ne fonctionne pas ?",
    "Algo não funciona?"
  ],
  "Comunica una incidencia del espacio.": [
    "Report an issue in the space.",
    "Signalez un incident dans l'espace.",
    "Comunique uma ocorrência no espaço."
  ],
  "Hola, Marta": [
    "Hello, Marta",
    "Bonjour, Marta",
    "Olá, Marta"
  ],
  "Qué bueno tenerte por aquí": [
    "It's good to have you here",
    "Ravi de vous retrouver ici",
    "Que bom ter a sua presença por aqui"
  ],
  "Reservar una sala": [
    "Book a room",
    "Réserver une salle",
    "Reservar uma sala"
  ],
  "2–4 pers.": [
    "2–4 people",
    "2–4 pers.",
    "2–4 pessoas"
  ],
  "Disponibilidad": [
    "Availability",
    "Disponibilité",
    "Disponibilidade"
  ],
  "Próximas reservas": [
    "Upcoming bookings",
    "Réservations à venir",
    "Próximas reservas"
  ],
  "Solicitudes": [
    "Enquiries",
    "Demandes",
    "Pedidos"
  ],
  "Contactos": [
    "Contacts",
    "Contacts",
    "Contactos"
  ],
  "Oportunidades": [
    "Opportunities",
    "Opportunités",
    "Oportunidades"
  ],
  "Presupuestos": [
    "Quotes",
    "Devis",
    "Orçamentos"
  ],
  "Recibidas": [
    "Received",
    "Reçues",
    "Recebidos"
  ],
  "Revisadas": [
    "Reviewed",
    "Examinées",
    "Revistos"
  ],
  "Entregadas": [
    "Delivered",
    "Livrées",
    "Entregues"
  ],
  "Con oportunidad": [
    "With opportunity",
    "Avec opportunité",
    "Com oportunidade"
  ],
  "Presupuesto enviado": [
    "Quote sent",
    "Devis envoyé",
    "Orçamento enviado"
  ],
  "Solicitudes por revisar": [
    "Enquiries to review",
    "Demandes à examiner",
    "Pedidos por rever"
  ],
  "Presupuestos en borrador": [
    "Draft quotes",
    "Devis en brouillon",
    "Orçamentos em rascunho"
  ],
  "Ventas por registrar en Ekon": [
    "Sales to record in Ekon",
    "Ventes à enregistrer dans Ekon",
    "Vendas por registar no Ekon"
  ],
  "Acuse enviado al cliente": [
    "Acknowledgement sent to customer",
    "Accusé de réception envoyé au client",
    "Confirmação enviada ao cliente"
  ],
  "Asignada al comercial": [
    "Assigned to sales representative",
    "Attribuée au commercial",
    "Atribuído ao comercial"
  ],
  "Presupuesto enviado por email": [
    "Quote sent by email",
    "Devis envoyé par e-mail",
    "Orçamento enviado por email"
  ],
  "Administración": [
    "Administration",
    "Administration",
    "Administração"
  ],
  "Equipo": [
    "Team",
    "Équipe",
    "Equipa"
  ],
  "Avisos": [
    "Notifications",
    "Notifications",
    "Avisos"
  ],
  "Dashboard": [
    "Dashboard",
    "Tableau de bord",
    "Painel"
  ],
  "Bandeja": [
    "Inbox",
    "Boîte de réception",
    "Caixa de entrada"
  ],
  "El ciclo comercial de un vistazo: de la solicitud a la venta.": [
    "The sales cycle at a glance: from enquiry to sale.",
    "Le cycle commercial en un coup d'œil : de la demande à la vente.",
    "O ciclo comercial de relance: do pedido à venda."
  ],
  "Embudo comercial": [
    "Sales funnel",
    "Entonnoir commercial",
    "Funil comercial"
  ],
  "Espera acción": [
    "Awaiting action",
    "Action attendue",
    "Aguarda ação"
  ],
  "Nueva solicitud": [
    "New enquiry",
    "Nouvelle demande",
    "Novo pedido"
  ],
  "Web · hace 5 min": [
    "Web · 5 min ago",
    "Web · il y a 5 min",
    "Web · há 5 min"
  ],
  "Producto de interés": [
    "Product of interest",
    "Produit recherché",
    "Produto de interesse"
  ],
  "Nave 500 m²": [
    "500 m² building",
    "Bâtiment de 500 m²",
    "Pavilhão de 500 m²"
  ],
  "Presupuesto": [
    "Quote",
    "Devis",
    "Orçamento"
  ],
  "Nave 500 m² — Francia": [
    "500 m² building — France",
    "Bâtiment de 500 m² — France",
    "Pavilhão de 500 m² — França"
  ],
  "Enviado": [
    "Sent",
    "Envoyé",
    "Enviado"
  ],
  "Actividad": [
    "Activity",
    "Activité",
    "Atividade"
  ],
  "Silos Spain | CRM y gestión comercial a medida | Automatizza": [
    "Silos Spain | Bespoke CRM and sales management | Automatizza",
    "Silos Spain | CRM et gestion commerciale sur mesure | Automatizza",
    "Silos Spain | CRM e gestão comercial à medida | Automatizza"
  ],
  "Una plataforma a medida para centralizar solicitudes, oportunidades y presupuestos de Silos Spain, conectando su gestión comercial y reduciendo tareas manuales.": [
    "A bespoke platform that brings Silos Spain's enquiries, opportunities and quotes together, connecting sales management and reducing manual tasks.",
    "Une plateforme sur mesure pour centraliser les demandes, opportunités et devis de Silos Spain, connecter sa gestion commerciale et réduire les tâches manuelles.",
    "Uma plataforma à medida para centralizar pedidos, oportunidades e orçamentos da Silos Spain, ligando a gestão comercial e reduzindo tarefas manuais."
  ],
  "Plataforma empresarial": [
    "Business platform",
    "Plateforme d'entreprise",
    "Plataforma empresarial"
  ],
  "De procesos dispersos a una gestión conectada.": [
    "From scattered processes to connected management.",
    "Des processus dispersés à une gestion connectée.",
    "De processos dispersos a uma gestão ligada."
  ],
  "Una plataforma diseñada para centralizar la gestión comercial, simplificar el trabajo diario y conectar procesos que antes funcionaban por separado.": [
    "A platform designed to centralise sales management, simplify daily work and connect processes that previously worked separately.",
    "Une plateforme conçue pour centraliser la gestion commerciale, simplifier le travail quotidien et connecter des processus qui fonctionnaient auparavant séparément.",
    "Uma plataforma concebida para centralizar a gestão comercial, simplificar o trabalho diário e ligar processos que antes funcionavam separadamente."
  ],
  "La información comercial, repartida entre distintas herramientas.": [
    "Sales information spread across different tools.",
    "L'information commerciale, répartie entre plusieurs outils.",
    "A informação comercial, repartida por diferentes ferramentas."
  ],
  "Información comercial dispersa, tareas manuales y herramientas independientes.": [
    "Scattered sales information, manual tasks and disconnected tools.",
    "Des informations commerciales dispersées, des tâches manuelles et des outils indépendants.",
    "Informação comercial dispersa, tarefas manuais e ferramentas independentes."
  ],
  "Un ecosistema empresarial modular con el CRM como núcleo, que permite integrar progresivamente procesos comerciales y administrativos.": [
    "A modular business ecosystem with CRM at its core, enabling sales and administrative processes to be integrated progressively.",
    "Un écosystème d'entreprise modulaire dont le CRM est le noyau, permettant d'intégrer progressivement les processus commerciaux et administratifs.",
    "Um ecossistema empresarial modular com o CRM como núcleo, que permite integrar progressivamente processos comerciais e administrativos."
  ],
  "Un núcleo común. Un sistema que puede crecer.": [
    "A shared core. A system with room to grow.",
    "Un noyau commun. Un système qui peut évoluer.",
    "Um núcleo comum. Um sistema que pode crescer."
  ],
  "01 / Gestión comercial": [
    "01 / Sales management",
    "01 / Gestion commerciale",
    "01 / Gestão comercial"
  ],
  "Todo el ciclo comercial, a la vista.": [
    "The entire sales cycle, in view.",
    "Tout le cycle commercial, en un regard.",
    "Todo o ciclo comercial, à vista."
  ],
  "Solicitudes, contactos, oportunidades y presupuestos comparten un mismo entorno. El dashboard ayuda a situar cada proceso y su siguiente paso.": [
    "Enquiries, contacts, opportunities and quotes share one environment. The dashboard helps show where each process stands and what comes next.",
    "Demandes, contacts, opportunités et devis partagent un même environnement. Le tableau de bord permet de situer chaque processus et son étape suivante.",
    "Pedidos, contactos, oportunidades e orçamentos partilham o mesmo ambiente. O painel ajuda a situar cada processo e o passo seguinte."
  ],
  "02 / Un entorno modular": [
    "02 / A modular environment",
    "02 / Un environnement modulaire",
    "02 / Um ambiente modular"
  ],
  "Conectar el trabajo, paso a paso.": [
    "Connecting work, step by step.",
    "Connecter le travail, étape par étape.",
    "Ligar o trabalho, passo a passo."
  ],
  "El CRM es el punto de partida para incorporar procesos administrativos, automatizaciones e IA allí donde aporten valor. Los nuevos módulos e integraciones se incorporan progresivamente.": [
    "The CRM is the starting point for adding administrative processes, automations and AI where they bring value. New modules and integrations are introduced progressively.",
    "Le CRM est le point de départ pour intégrer des processus administratifs, des automatisations et de l'IA là où ils apportent de la valeur. Les nouveaux modules et intégrations sont ajoutés progressivement.",
    "O CRM é o ponto de partida para incorporar processos administrativos, automatizações e IA onde acrescentem valor. Os novos módulos e integrações são incorporados progressivamente."
  ],
  "Representación del CRM con datos ficticios de demostración.": [
    "CRM interface representation using fictitious demo data.",
    "Représentation du CRM avec des données fictives de démonstration.",
    "Representação do CRM com dados fictícios de demonstração."
  ],
  "APC Europe | App para logística y recogidas | Automatizza": [
    "APC Europe | Logistics and collections app | Automatizza",
    "APC Europe | Application de logistique et de collecte | Automatizza",
    "APC Europe | Aplicação de logística e recolhas | Automatizza"
  ],
  "Aplicación web para APC Europe que permite registrar recogidas y viajes desde el móvil y centralizar la información de sus operaciones de transporte.": [
    "A web application for APC Europe to record collections and trips on mobile and centralise information from its transport operations.",
    "Une application web pour APC Europe qui permet d'enregistrer les collectes et trajets sur mobile et de centraliser les informations de ses opérations de transport.",
    "Aplicação web para a APC Europe que permite registar recolhas e viagens no telemóvel e centralizar a informação das suas operações de transporte."
  ],
  "Aplicación de operaciones": [
    "Operations application",
    "Application de gestion des opérations",
    "Aplicação de operações"
  ],
  "Cada recogida registrada. Cada viaje bajo control.": [
    "Every collection recorded. Every trip under control.",
    "Chaque collecte enregistrée. Chaque trajet maîtrisé.",
    "Cada recolha registada. Cada viagem sob controlo."
  ],
  "Una aplicación web diseñada para simplificar el trabajo de los conductores y centralizar la información de las operaciones de transporte y recogida de materia prima.": [
    "A web application designed to simplify drivers' work and centralise information from transport and raw material collection operations.",
    "Une application web conçue pour simplifier le travail des conducteurs et centraliser les informations des opérations de transport et de collecte de matières premières.",
    "Uma aplicação web concebida para simplificar o trabalho dos motoristas e centralizar a informação das operações de transporte e recolha de matéria-prima."
  ],
  "Aplicación web": [
    "Web application",
    "Application web",
    "Aplicação web"
  ],
  "Logística": [
    "Logistics",
    "Logistique",
    "Logística"
  ],
  "Experiencia móvil": [
    "Mobile experience",
    "Expérience mobile",
    "Experiência móvel"
  ],
  "Cada ruta genera información que hay que organizar.": [
    "Every route generates information that needs organising.",
    "Chaque tournée génère des informations à organiser.",
    "Cada rota gera informação que é preciso organizar."
  ],
  "Organizar los datos generados durante los viajes, las recogidas y las descargas, facilitando su registro y consulta.": [
    "Organising the data generated during trips, collections and unloading, making it easier to record and consult.",
    "Organiser les données générées pendant les trajets, les collectes et les déchargements pour faciliter leur enregistrement et leur consultation.",
    "Organizar os dados gerados durante as viagens, as recolhas e as descargas, facilitando o seu registo e consulta."
  ],
  "Digitalización de viajes, recogidas, descargas, documentación y controles operativos desde una aplicación adaptada al móvil.": [
    "Digitising trips, collections, unloading, documentation and operational checks through a mobile-friendly application.",
    "La numérisation des trajets, collectes, déchargements, documents et contrôles opérationnels dans une application adaptée au mobile.",
    "Digitalização de viagens, recolhas, descargas, documentação e controlos operacionais numa aplicação adaptada ao telemóvel."
  ],
  "Diseñada para quien está en ruta.": [
    "Designed for people on the road.",
    "Conçue pour les personnes sur le terrain.",
    "Concebida para quem está na estrada."
  ],
  "01 / Desde el móvil": [
    "01 / On mobile",
    "01 / Depuis le mobile",
    "01 / No telemóvel"
  ],
  "Registrar una recogida, desde donde sucede.": [
    "Record a collection, right where it happens.",
    "Enregistrer une collecte, là où elle a lieu.",
    "Registar uma recolha, no local onde acontece."
  ],
  "Compartimentos, kilos y datos de calidad se reúnen en un registro pensado para el conductor. Una interfaz centrada en la tarea, en el lugar de trabajo.": [
    "Compartments, kilograms and quality data come together in a record designed for the driver. An interface focused on the task, in the workplace.",
    "Compartiments, kilos et données de qualité sont réunis dans un enregistrement pensé pour le conducteur. Une interface centrée sur la tâche, sur le lieu de travail.",
    "Compartimentos, quilos e dados de qualidade reúnem-se num registo pensado para o motorista. Uma interface centrada na tarefa, no local de trabalho."
  ],
  "02 / Visión operativa": [
    "02 / Operational overview",
    "02 / Vue opérationnelle",
    "02 / Visão operacional"
  ],
  "Del registro al conjunto del viaje.": [
    "From the record to the whole trip.",
    "De l'enregistrement à l'ensemble du trajet.",
    "Do registo ao conjunto da viagem."
  ],
  "Recogidas, descargas y documentación forman parte de una misma operación. Toda la información, organizada para facilitar su consulta y seguimiento.": [
    "Collections, unloading and documentation are part of the same operation. All the information is organised to make it easier to consult and follow up.",
    "Collectes, déchargements et documents font partie d'une même opération. Toutes les informations sont organisées pour faciliter leur consultation et leur suivi.",
    "Recolhas, descargas e documentação fazem parte da mesma operação. Toda a informação, organizada para facilitar a consulta e o acompanhamento."
  ],
  "Representación de la interfaz móvil con datos ficticios de demostración.": [
    "Mobile interface representation using fictitious demo data.",
    "Représentation de l'interface mobile avec des données fictives de démonstration.",
    "Representação da interface móvel com dados fictícios de demonstração."
  ],
  "La Factory Coworking Castelldefels | App de reservas a medida | Automatizza": [
    "La Factory Coworking | Room booking app | Automatizza",
    "La Factory Coworking | Application de réservation de salles | Automatizza",
    "La Factory Coworking | Aplicação de reservas de salas | Automatizza"
  ],
  "Aplicación web a medida para La Factory Coworking Castelldefels que centraliza reservas de salas, usuarios, calendarios y servicios para simplificar la gestión diaria del coworking.": [
    "A web application for La Factory Coworking that brings room bookings, users and services together to simplify daily management of the space.",
    "Une application web pour La Factory Coworking qui réunit réservations de salles, utilisateurs et services pour simplifier la gestion quotidienne de l'espace.",
    "Aplicação web para a La Factory Coworking que reúne reservas de salas, utilizadores e serviços para simplificar a gestão diária do espaço."
  ],
  "Webapp de coworking": [
    "Coworking web app",
    "Application web de coworking",
    "Aplicação web de coworking"
  ],
  "Un espacio compartido. Una gestión mucho más sencilla.": [
    "A shared space. Much simpler management.",
    "Un espace partagé. Une gestion bien plus simple.",
    "Um espaço partilhado. Uma gestão muito mais simples."
  ],
  "La Factory Coworking es un espacio de coworking situado en Castelldefels. Desarrollamos una aplicación web a medida para centralizar la gestión de reservas, usuarios y servicios y reducir tareas administrativas del día a día.": [
    "A web application that brings coworking bookings, users and services together in a simple digital experience.",
    "Une application web qui réunit réservations, utilisateurs et services du coworking dans une expérience numérique simple.",
    "Uma aplicação web que reúne reservas, utilizadores e serviços do coworking numa experiência digital simples."
  ],
  "Reservas": [
    "Bookings",
    "Réservations",
    "Reservas"
  ],
  "Experiencia de usuario": [
    "User experience",
    "Expérience utilisateur",
    "Experiência de utilização"
  ],
  "Un espacio compartido, muchas tareas por coordinar.": [
    "A shared space, many tasks to coordinate.",
    "Un espace partagé, de nombreuses tâches à coordonner.",
    "Um espaço partilhado, muitas tarefas para coordenar."
  ],
  "Facilitar la organización diaria de un espacio de coworking y reducir la dispersión de tareas administrativas.": [
    "Making daily coworking operations easier to organise and reducing scattered administrative tasks.",
    "Faciliter l'organisation quotidienne d'un espace de coworking et réduire la dispersion des tâches administratives.",
    "Facilitar a organização diária de um espaço de coworking e reduzir a dispersão das tarefas administrativas."
  ],
  "Un entorno propio para gestionar reservas, miembros, calendarios y distintos servicios del espacio. El proyecto combina software a medida y automatización de procesos para facilitar la gestión de salas, reservas y servicios del espacio.": [
    "A dedicated environment for managing bookings, members, calendars and the space's various services.",
    "Un environnement dédié pour gérer les réservations, les membres, les calendriers et les différents services de l'espace.",
    "Um ambiente próprio para gerir reservas, membros, calendários e os vários serviços do espaço."
  ],
  "La experiencia del espacio, también en digital.": [
    "The space's experience, online too.",
    "L'expérience du lieu, aussi en numérique.",
    "A experiência do espaço, também no digital."
  ],
  "01 / Calendario y reservas": [
    "01 / Calendar and bookings",
    "01 / Calendrier et réservations",
    "01 / Calendário e reservas"
  ],
  "Encontrar una sala. Reservar un momento.": [
    "Find a room. Book a moment.",
    "Trouver une salle. Réserver un moment.",
    "Encontrar uma sala. Reservar um momento."
  ],
  "Consultar el calendario, elegir una sala y confirmar una reserva desde el móvil.": [
    "Check the calendar, choose a room and confirm a booking on mobile.",
    "Consulter le calendrier, choisir une salle et confirmer une réservation sur mobile.",
    "Consultar o calendário, escolher uma sala e confirmar uma reserva no telemóvel."
  ],
  "02 / El espacio personal": [
    "02 / The personal space",
    "02 / L'espace personnel",
    "02 / A área pessoal"
  ],
  "Una experiencia común, en cualquier pantalla.": [
    "One consistent experience, on any screen.",
    "Une expérience cohérente, sur tous les écrans.",
    "Uma experiência comum, em qualquer ecrã."
  ],
  "La información del coworker y sus reservas, reunidas en un espacio personal accesible desde el ordenador y el móvil.": [
    "The coworker's information and bookings, together in a personal space accessible on desktop and mobile.",
    "Les informations du membre et ses réservations réunies dans un espace personnel accessible sur ordinateur et mobile.",
    "A informação do coworker e as suas reservas, reunidas numa área pessoal acessível no computador e no telemóvel."
  ],
  "Interfaces web y móvil · Datos de ejemplo.": [
    "Web and mobile interfaces · Example data.",
    "Interfaces web et mobile · Données d'exemple.",
    "Interfaces web e móvel · Dados de exemplo."
  ],
  "Solicitudes, oportunidades y presupuestos en un mismo entorno": [
    "Enquiries, opportunities and quotes in one environment",
    "Demandes, opportunités et devis dans un même environnement",
    "Pedidos, oportunidades e orçamentos num único ambiente"
  ],
  "Plataforma empresarial para centralizar CRM, gestión comercial, presupuestos, facturas y automatizaciones en un mismo entorno.": [
    "A business platform to bring CRM, sales management, quotes, invoices and automations together in one environment.",
    "Une plateforme d'entreprise pour centraliser CRM, gestion commerciale, devis, factures et automatisations dans un même environnement.",
    "Plataforma empresarial para centralizar CRM, gestão comercial, orçamentos, faturas e automatizações num único ambiente."
  ],
  "Dashboard real de la plataforma empresarial de Silos Spain": [
    "Actual dashboard of Silos Spain's business platform",
    "Tableau de bord réel de la plateforme d'entreprise de Silos Spain",
    "Painel real da plataforma empresarial da Silos Spain"
  ],
  "Recogidas y viajes registrados desde el móvil": [
    "Collections and trips recorded on mobile",
    "Collectes et trajets enregistrés sur mobile",
    "Recolhas e viagens registadas no telemóvel"
  ],
  "Aplicación para digitalizar recogidas y descargas de transportistas, facilitando el trabajo de conductores y la gestión operativa.": [
    "An application to digitise drivers' collections and unloading operations, supporting drivers' work and operational management.",
    "Une application pour numériser les collectes et déchargements des transporteurs, facilitant le travail des conducteurs et la gestion opérationnelle.",
    "Aplicação para digitalizar recolhas e descargas de transportadores, facilitando o trabalho dos motoristas e a gestão operacional."
  ],
  "Aplicación APC Europe para la gestión operativa de transportistas": [
    "APC Europe application for transport operations management",
    "Application APC Europe pour la gestion opérationnelle des transporteurs",
    "Aplicação APC Europe para a gestão operacional de transportadores"
  ],
  "Reservas de salas y gestión diaria del coworking": [
    "Room bookings and daily coworking management",
    "Réservations de salles et gestion quotidienne du coworking",
    "Reservas de salas e gestão diária do coworking"
  ],
  "Una aplicación web para consultar la disponibilidad de las salas, gestionar reservas y organizar el día a día del coworking.": [
    "A web application to check room availability, manage bookings and organise the coworking space's day-to-day operations.",
    "Une application web pour consulter la disponibilité des salles, gérer les réservations et organiser le quotidien du coworking.",
    "Uma aplicação web para consultar a disponibilidade das salas, gerir reservas e organizar o dia a dia do coworking."
  ],
  "Webapp de La Factory Coworking para la reserva de salas y servicios": [
    "La Factory Coworking web app for room and service bookings",
    "Application web de La Factory Coworking pour la réservation de salles et de services",
    "Aplicação web da La Factory Coworking para a reserva de salas e serviços"
  ],
  "Otro": [
    "Other",
    "Autre",
    "Outro"
  ],
  "Escribe tu nombre (máximo 100 caracteres).": [
    "Enter your name (up to 100 characters).",
    "Indiquez votre nom (100 caractères maximum).",
    "Introduza o seu nome (máximo de 100 caracteres)."
  ],
  "Introduce un email válido.": [
    "Enter a valid email address.",
    "Indiquez une adresse e-mail valide.",
    "Introduza um email válido."
  ],
  "Elige una de las opciones disponibles.": [
    "Choose one of the available options.",
    "Choisissez l'une des options disponibles.",
    "Escolha uma das opções disponíveis."
  ],
  "Cuéntanos qué te gustaría mejorar (máximo 5.000 caracteres).": [
    "Tell us what you'd like to improve (up to 5,000 characters).",
    "Dites-nous ce que vous aimeriez améliorer (5 000 caractères maximum).",
    "Conte-nos o que gostaria de melhorar (máximo de 5.000 caracteres)."
  ],
  "Confirma que solo estás usando datos ficticios para esta prueba.": [
    "Confirm that you are using fictitious data only for this test.",
    "Confirmez que vous utilisez uniquement des données fictives pour ce test.",
    "Confirme que está a utilizar apenas dados fictícios para este teste."
  ],
  "Necesitamos que leas y aceptes la política de privacidad.": [
    "Please read and accept the privacy policy.",
    "Veuillez lire et accepter la politique de confidentialité.",
    "Precisamos que leia e aceite a política de privacidade."
  ],
  "No se ha podido validar la solicitud.": [
    "We couldn't validate the request.",
    "Nous n'avons pas pu valider la demande.",
    "Não foi possível validar o pedido."
  ],
  "Formato de solicitud no válido.": [
    "Invalid request format.",
    "Format de demande non valide.",
    "Formato de pedido inválido."
  ],
  "Has enviado varias solicitudes. Espera unos minutos antes de volver a intentarlo.": [
    "You've sent several requests. Wait a few minutes before trying again.",
    "Vous avez envoyé plusieurs demandes. Patientez quelques minutes avant de réessayer.",
    "Enviou vários pedidos. Aguarde alguns minutos antes de voltar a tentar."
  ],
  "No se ha podido leer la solicitud. Revisa su contenido.": [
    "We couldn't read the request. Check its contents.",
    "Nous n'avons pas pu lire la demande. Vérifiez son contenu.",
    "Não foi possível ler o pedido. Verifique o seu conteúdo."
  ],
  "Revisa los datos del formulario.": [
    "Check the form details.",
    "Vérifiez les données du formulaire.",
    "Reveja os dados do formulário."
  ],
  "Revisa los campos indicados.": [
    "Check the highlighted fields.",
    "Vérifiez les champs indiqués.",
    "Reveja os campos assinalados."
  ],
  "Actualiza la página antes de volver a enviar el mensaje.": [
    "Refresh the page before sending the message again.",
    "Actualisez la page avant d'envoyer à nouveau le message.",
    "Atualize a página antes de voltar a enviar a mensagem."
  ],
  "Espera unos minutos antes de volver a enviar otro mensaje.": [
    "Wait a few minutes before sending another message.",
    "Patientez quelques minutes avant d'envoyer un autre message.",
    "Aguarde alguns minutos antes de enviar outra mensagem."
  ],
  "No podemos enviar tu mensaje ahora. Inténtalo de nuevo más tarde.": [
    "We can't send your message right now. Please try again later.",
    "Nous ne pouvons pas envoyer votre message pour le moment. Veuillez réessayer plus tard.",
    "Não podemos enviar a sua mensagem agora. Tente novamente mais tarde."
  ],
  "No se ha podido enviar tu mensaje. Puedes volver a intentarlo o escribirnos por email.": [
    "Your message couldn't be sent. You can try again or contact us by email.",
    "Votre message n'a pas pu être envoyé. Vous pouvez réessayer ou nous écrire par e-mail.",
    "Não foi possível enviar a sua mensagem. Pode tentar novamente ou contactar-nos por email."
  ],
  "No hemos podido confirmar el envío. Inténtalo de nuevo más tarde.": [
    "We couldn't confirm your message was sent. Please try again later.",
    "Nous n'avons pas pu confirmer l'envoi. Veuillez réessayer plus tard.",
    "Não foi possível confirmar o envio. Tente novamente mais tarde."
  ],
  "No hemos podido confirmar el envío. Conservamos el texto en pantalla para que puedas volver a intentarlo.": [
    "We couldn't confirm your message was sent. Your text remains on screen so you can try again.",
    "Nous n'avons pas pu confirmer l'envoi. Votre texte reste à l'écran pour vous permettre de réessayer.",
    "Não foi possível confirmar o envio. Mantemos o texto no ecrã para poder tentar novamente."
  ],
  "Automatizza | Automatización de procesos e IA para empresas": [
    "Automatizza | Process automation and AI for businesses",
    "Automatizza | Automatisation des processus et IA pour les entreprises",
    "Automatizza | Automatização de processos e IA para empresas"
  ],
  "Automatizamos tareas repetitivas, conectamos herramientas y desarrollamos soluciones a medida para que tu empresa trabaje mejor.": [
    "We automate repetitive tasks, connect tools and build bespoke solutions to help your business work better.",
    "Nous automatisons les tâches répétitives, connectons vos outils et développons des solutions sur mesure pour que votre entreprise travaille mieux.",
    "Automatizamos tarefas repetitivas, ligamos ferramentas e desenvolvemos soluções à medida para a sua empresa trabalhar melhor."
  ],
  "Contacto | Automatizza": [
    "Contact | Automatizza",
    "Contact | Automatizza",
    "Contacto | Automatizza"
  ],
  "Cuéntanos cómo trabaja tu empresa y qué te gustaría mejorar. En Automatizza te ayudamos a encontrar una solución práctica y adaptada a tu negocio.": [
    "Tell us how your business works and what you'd like to improve. Automatizza helps you find a practical solution tailored to your business.",
    "Expliquez-nous comment travaille votre entreprise et ce que vous aimeriez améliorer. Automatizza vous aide à trouver une solution pratique et adaptée à votre activité.",
    "Conte-nos como trabalha a sua empresa e o que gostaria de melhorar. Na Automatizza, ajudamos a encontrar uma solução prática e adaptada ao seu negócio."
  ],
  "¿Hay algún proceso de tu empresa que podría funcionar mejor?": [
    "Is there a process in your business that could work better?",
    "Un processus de votre entreprise pourrait-il mieux fonctionner ?",
    "Há algum processo da sua empresa que poderia funcionar melhor?"
  ],
  "No necesitas tenerlo todo definido.": [
    "You don't need to have it all figured out.",
    "Vous n'avez pas besoin d'avoir tout défini.",
    "Não precisa de ter tudo definido."
  ],
  "Cuéntanos cómo trabajáis ahora y qué te gustaría mejorar. Te ayudamos a encontrar la mejor forma de resolverlo.": [
    "Tell us how you work today and what you'd like to improve. We'll help you find the best way to solve it.",
    "Expliquez-nous comment vous travaillez aujourd'hui et ce que vous aimeriez améliorer. Nous vous aidons à trouver la meilleure façon d'y répondre.",
    "Conte-nos como trabalham agora e o que gostaria de melhorar. Ajudamos a encontrar a melhor forma de o resolver."
  ],
  "Menú de navegación": [
    "Navigation menu",
    "Menu de navigation",
    "Menu de navegação"
  ],
  "Abrir menú": [
    "Open menu",
    "Ouvrir le menu",
    "Abrir menu"
  ],
  "Enviando…": [
    "Sending…",
    "Envoi…",
    "A enviar…"
  ],
  "Salario bruto + costes de empresa.": [
    "Gross salary + employer costs.",
    "Salaire brut + charges employeur.",
    "Salário bruto + encargos da empresa."
  ],
  "Introduce un importe entre 0,01 y 500 €.": [
    "Enter an amount between €0.01 and €500.",
    "Indiquez un montant entre 0,01 et 500 €.",
    "Introduza um valor entre 0,01 e 500 €."
  ],
  "Ver el recorrido de {project}": [
    "Watch the {project} walkthrough",
    "Voir le parcours de {project}",
    "Ver o percurso de {project}"
  ],
  "Idioma": [
    "Language",
    "Langue",
    "Idioma"
  ],
  "Traducción no publicada": [
    "Translation not published",
    "Traduction non publiée",
    "Tradução não publicada"
  ],
  "En español": [
    "In Spanish",
    "En espagnol",
    "Em espanhol"
  ],
"ES":["EN","FR","PT"],
"3 por revisar · 2 por entregar":["3 to review · 2 to deliver","3 à examiner · 2 à livrer","3 por rever · 2 por entregar"],
"34 leads · 18 clientes":["34 leads · 18 customers","34 prospects · 18 clients","34 potenciais clientes · 18 clientes"],
"Pipeline 412.000 €":["Pipeline €412,000","Pipeline 412 000 €","Pipeline 412.000 €"],
"5 enviados · 2 en borrador":["5 sent · 2 drafts","5 envoyés · 2 en brouillon","5 enviados · 2 em rascunho"],
"Hoy, 09:12":["Today, 09:12","Aujourd'hui, 09:12","Hoje, 09:12"],
"Hoy, 09:30":["Today, 09:30","Aujourd'hui, 09:30","Hoje, 09:30"],
"Hoy, 12:05":["Today, 12:05","Aujourd'hui, 12:05","Hoje, 12:05"],
"Jueves, 15 de octubre":["Thursday, 15 October","Jeudi 15 octobre","Quinta-feira, 15 de outubro"],
"Martes, 20 de octubre":["Tuesday, 20 October","Mardi 20 octobre","Terça-feira, 20 de outubro"],
"OCT":["OCT","OCT","OUT"],
"Ver calendario": ["View calendar", "Voir le calendrier", "Ver calendário"],
"Ver todas": ["View all", "Tout voir", "Ver todas"]
};
export default messages;

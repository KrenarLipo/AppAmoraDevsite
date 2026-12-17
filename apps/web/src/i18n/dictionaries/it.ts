import type { Dictionary } from "../types";

const it: Dictionary = {
  meta: {
    title: "Sviluppo di agenti AI e vibe coding per aziende | AppAmora",
    description:
      "AppAmora sviluppa agenti AI, web app su misura con il vibe coding e SEO pronta per l'AI per piccole imprese in Italia e in Albania. Prenota una call gratuita.",
  },
  // Search titles (50–60 characters, complete) and descriptions (140–160) for each page.
  seo: {
    services: {
      title: "Servizi di sviluppo software e AI dall'Albania | AppAmora",
      description:
        "Sviluppo di agenti AI, vibe coding e AI SEO da una software house di Tirana. Preventivi chiari, consegne rapide e supporto in italiano. Prenota una call.",
    },
    pricing: {
      title: "Prezzi di siti web e AI per piccole imprese | AppAmora",
      description:
        "Siti web da {starterPrice} al mese con {trialDays} giorni di prova gratuita, più preventivi fissi per agenti AI e web app su misura. Confronta i piani e scegli il tuo.",
    },
    contact: {
      title: "Contatta AppAmora – Sviluppo AI e software a Tirana",
      description:
        "Raccontaci il tuo progetto: agenti AI, web app o SEO. Ti rispondiamo con un piano e un preventivo, e la prima call è gratuita. Scrivici o chiamaci oggi.",
    },
    blog: {
      title: "Blog su AI per aziende: agenti, vibe coding e SEO | AppAmora",
      description:
        "Articoli pratici su agenti AI, vibe coding e AI SEO per chi guida una piccola impresa: cosa automatizzare, cosa sviluppare e come iniziare. Leggi gli articoli.",
    },
    about: {
      title: "Chi siamo – Software house e agenti AI a Tirana | AppAmora",
      description:
        "AppAmora è una software house di Tirana che sviluppa agenti AI, web app su misura e AI SEO per piccole imprese. Scopri come lavoriamo e contattaci.",
    },
    templates: {
      title: "Template di siti web per attività, senza codice | AppAmora",
      description:
        "Sei template pronti per ristoranti, saloni, negozi, palestre e studi professionali. Modifichi testi, foto e lingue senza codice. Iscriviti alla lista d'attesa.",
    },
    privacy: {
      title: "Privacy policy – Come trattiamo i tuoi dati | AppAmora",
      description:
        "Come AppAmora raccoglie, usa e protegge i dati personali su appamora.com e nei siti dei clienti, e come puoi esercitare i tuoi diritti. Leggi l'informativa.",
    },
    terms: {
      title: "Termini e condizioni per clienti e visitatori | AppAmora",
      description:
        "Le condizioni per usare appamora.com e i servizi AppAmora: piani, prova gratuita, pagamenti, disdetta e responsabilità. Leggile prima di iscriverti.",
    },
  },
  // Questions on the home page (also FAQPage structured data). {starterPrice} and {proPrice} come from the settings.
  homeFaq: {
    title: "Domande sul tuo sito web",
    items: [{"q": "Quanto costa un sito web?", "a": "Starter costa {starterPrice} al mese e Pro {proPrice} al mese. Entrambi iniziano con 2 settimane di prova gratuita e i dati di pagamento si aggiungono solo alla fine della prova."}, {"q": "Quanto tempo serve per creare il sito?", "a": "Scegli un template, aggiungi nome, logo, foto e contatti e il sito è pronto da pubblicare. La maggior parte dei titolari ha una prima versione lo stesso giorno."}, {"q": "Posso modificare il sito da solo?", "a": "Sì. Testi, foto, pagine, colori e lingue si cambiano da una dashboard semplice, senza codice. Ogni modifica si vede subito sul sito."}, {"q": "Dominio e hosting sono inclusi?", "a": "L'hosting è incluso. Il sito parte su un indirizzo gratuito come tuonome.appamora.com. Se hai già un dominio, ti consegniamo il sito finito per quel dominio."}, {"q": "Il sito è ottimizzato per la SEO?", "a": "Ogni pagina ha il suo titolo e il testo della home diventa la descrizione mostrata da Google. I siti sono veloci, funzionano bene sui telefoni e possono essere in più lingue. Per più visibilità, il nostro servizio di AI SEO si occupa di parole chiave e contenuti."}],
  },
  nav: {
    services: "Servizi",
    templates: "Template",
    pricing: "Prezzi",
    blog: "Blog",
    about: "Chi siamo",
    contact: "Contatti",
    login: "Accedi",
    startTrial: "Prova gratis",
    language: "Lingua",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
    home: "Home di AppAmora",
    skipToContent: "Vai al contenuto",
  },
  hero: {
    titleStart: "La tua attività online. Costruita con intelligenza,",
    titleAccent: "gestita da te.",
    subtitle:
      "AppAmora crea agenti AI, web app su misura in tempi rapidi e SEO pronta per l'AI — più una piattaforma semplice che ogni attività può modificare senza scrivere una riga di codice.",
    primaryCta: "Provalo gratis per 2 settimane",
    secondaryCta: "Scopri i servizi",
    perks: ["2 settimane gratis", "English · Italiano · Shqip", "Online in pochi minuti"],
    mock: {
      dashboard: "Dashboard",
      slideshow: "Slideshow",
      pages: "Pagine",
      languages: "Lingue",
      subscribers: "Iscritti",
      theme: "Tema",
      slideTitle: "Costruiamo brand online",
      slideHint: "Slide 1 di 3 · trascina per riordinare",
    },
  },
  services: {
    eyebrow: "Cosa facciamo",
    title: "Tre modi per mettere l'AI al lavoro per la tua attività.",
    bookCall: "Prenota una call gratuita",
    learnMore: "Scopri di più",
    whatYouGet: "Cosa ottieni",
    ctaTitle: "Parliamo del tuo progetto",
    ctaBody: "Raccontaci di cosa hai bisogno: ti risponderemo con un piano e un preventivo.",
    ctaButton: "Contattaci",
    howItWorks: "Come funziona",
    faqTitle: "Domande frequenti",
    forWhom: "Per chi è",
    examplesTitle: "Esempi",
    examplesIntro: "Idee di come può funzionare per una piccola impresa:",
    pricingTitle: "Prezzi",
    pricingLink: "Vedi piani e prezzi",
    relatedTitle: "Servizi correlati",
    timelineTitle: "Tempi",
    fromBlog: "Dal blog",
    items: {
      "ai-agents": {
        name: "Agenti AI",
        summary:
          "Assistenti su misura che rispondono ai tuoi clienti, raccolgono prenotazioni e gestiscono il lavoro ripetitivo — giorno e notte.",
        bullets: ["Assistenti per sito e chat", "Raccolta e qualificazione dei contatti", "Automazione dei processi"],
        description:
          "Un agente AI è un assistente digitale addestrato sulla tua attività: i tuoi servizi, i prezzi, gli orari e il modo in cui parli con i clienti. Risponde alle domande sul tuo sito o sui social, raccoglie i contatti delle persone interessate e ti passa la conversazione quando serve una persona. Dietro le quinte, gli agenti possono anche occuparsi di compiti ripetitivi come smistare le email, aggiornare fogli di calcolo o inviare follow-up.",
        seoTitle: "Sviluppo di agenti AI per piccole imprese | AppAmora",
        seoDescription: "Sviluppo di agenti AI su misura per piccole imprese: assistenti chat, raccolta contatti e automazioni addestrati sui tuoi dati. Prenota una call gratuita.",
        headline: "Sviluppo di agenti AI per la tua attività",
        process: [{"title": "Call conoscitiva", "body": "Analizziamo le domande, le attività e gli strumenti con cui il tuo team lavora ogni giorno e scegliamo da cosa far partire l'agente AI."}, {"title": "Sviluppo e addestramento", "body": "Costruiamo l'agente su un modello linguistico moderno e lo addestriamo su servizi, prezzi, documenti e tono di voce della tua attività."}, {"title": "Integrazione", "body": "L'agente va online sul tuo sito, su WhatsApp o via email e si collega a calendario, CRM o fogli di calcolo."}, {"title": "Lancio e miglioramento", "body": "Monitoriamo le conversazioni reali, colmiamo le lacune e aggiungiamo nuove funzioni man mano che l'attività cresce."}],
        faq: [{"q": "Cos'è un agente AI?", "a": "Un agente AI è un software che capisce richieste in linguaggio naturale e agisce di conseguenza: risponde alle domande, fissa appuntamenti, qualifica i contatti o aggiorna i tuoi sistemi. A differenza di un semplice chatbot con risposte fisse, lavora sulle informazioni della tua attività e può usare strumenti."}, {"q": "Quanto tempo richiede lo sviluppo di un agente AI?", "a": "Un agente mirato, come un assistente sul sito che risponde alle domande frequenti e raccoglie contatti, di solito è online in due-quattro settimane. Gli agenti collegati a più sistemi interni richiedono più tempo: ricevi tempi chiari insieme al preventivo."}, {"q": "Quanto costa un agente AI su misura?", "a": "Dipende da cosa fa l'agente e da quali strumenti collega. Dopo una call gratuita ti inviamo un preventivo fisso, così conosci il costo prima di iniziare."}, {"q": "I dati dei miei clienti sono al sicuro?", "a": "Sì. L'agente accede solo alle informazioni di cui ha bisogno, il lavoro segue il GDPR e sei tu a decidere cosa può vedere e fare."}, {"q": "L'agente parla italiano e albanese?", "a": "Sì. I nostri agenti lavorano in inglese, italiano, albanese, tedesco e francese e rispondono nella lingua in cui scrive il cliente."}, {"q": "Servono competenze tecniche per usare un agente AI?", "a": "No. Alla parte tecnica pensiamo noi. Tu ci dici cosa deve sapere e fare l'agente, controlli le sue risposte durante i test e ricevi un avviso quando una conversazione richiede una persona."}, {"q": "Che differenza c'è tra un chatbot e un agente AI?", "a": "Un chatbot classico segue uno script fisso. Un agente AI capisce domande libere, lavora sulle informazioni della tua attività e può agire, per esempio aggiungere una prenotazione al calendario o inviarti un contatto via email. Sviluppiamo entrambi, in base a ciò che serve alla tua attività."}, {"q": "Un assistente AI può gestire le prenotazioni?", "a": "Sì. Un assistente AI per le prenotazioni risponde sulla disponibilità, raccoglie i dati della prenotazione e la inserisce nel calendario o te la invia da confermare, in italiano, albanese o inglese."}],
        timeline:
          "Un chatbot o agente AI mirato, come un assistente sul sito che risponde alle domande e raccoglie contatti, di solito va online in 2-4 settimane: circa una settimana per progettarlo e svilupparlo, una di test con domande reali, poi il lancio. Gli agenti collegati a più sistemi richiedono più tempo e il preventivo indica il piano esatto.",
        audience:
          "Per piccole e medie imprese che rispondono ogni giorno alle stesse domande, perdono contatti fuori orario o passano ore a copiare e incollare dati. Il risultato: i clienti ricevono risposte in pochi secondi e il tuo team recupera tempo per il lavoro che solo le persone sanno fare.",
        examples: [{"title": "Ristorante o bar", "body": "Un assistente sul sito che risponde su menu, orari e allergeni e registra le prenotazioni dei tavoli direttamente nel tuo calendario."}, {"title": "Studio medico o centro estetico", "body": "Un agente che fissa, sposta e conferma gli appuntamenti, manda un promemoria il giorno prima e risponde sui prezzi in italiano, albanese o inglese."}, {"title": "Commercialista o studio di consulenza", "body": "Un agente di back office che smista le email in arrivo, copia i dati delle fatture in un foglio di calcolo e prepara risposte da approvare."}],
        pricing:
          "Ogni agente AI ha un prezzo a progetto, in base a cosa fa e a quali strumenti si collega. Dopo una call gratuita ricevi un preventivo fisso con perimetro e tempi chiari, prima di iniziare. Se ti serve anche un sito, i nostri piani partono da {starterPrice} al mese.",
        indexIntro:
          "Con lo sviluppo di agenti AI trasformiamo la tua esperienza in un assistente che risponde ai clienti, fissa appuntamenti e raccoglie contatti a qualsiasi ora. Ogni agente è addestrato su servizi, prezzi e tono della tua attività e collegato agli strumenti che già usi.",
        deliverables: [
          "Un assistente chat sul tuo sito, addestrato sui tuoi contenuti",
          "Raccolta contatti che ti invia direttamente i clienti qualificati",
          "Automazione di prenotazioni e domande frequenti",
          "Collegamento agli strumenti che usi già (email, fogli, CRM)",
          "Monitoraggio e miglioramenti dopo il lancio",
          "Documentazione e una breve formazione per il tuo team",
        ],
      },
      "vibe-coding": {
        name: "Vibe Coding",
        summary:
          "Web app, strumenti e prototipi sviluppati con l'aiuto dell'AI — consegnati in giorni, non in mesi.",
        bullets: ["MVP e strumenti interni", "Landing page e web app", "Integrazioni e API"],
        description:
          "Vibe coding significa costruire software insieme all'AI: descriviamo cosa deve fare il prodotto, l'AI scrive gran parte del codice e sviluppatori esperti lo revisionano, lo rifiniscono e lo pubblicano. Il risultato è software vero e manutenibile — consegnato molto più in fretta e a una frazione del costo abituale. Ideale per testare un'idea, sostituire un foglio di calcolo disordinato o lanciare in tempo la pagina di una campagna.",
        seoTitle: "Servizi di vibe coding: web app su misura | AppAmora",
        seoDescription: "Servizi di vibe coding per piccole imprese: web app, MVP e strumenti interni sviluppati con l'AI e revisionati da sviluppatori esperti. Chiedi un preventivo.",
        headline: "Vibe coding: software sviluppato con l'AI, consegnato in fretta",
        process: [{"title": "Descrivi l'idea", "body": "Raccontaci cosa deve fare il software, chi lo userà e quale risultato ti aspetti. Non serve un documento tecnico."}, {"title": "Prototipo in pochi giorni", "body": "Con strumenti di sviluppo AI costruiamo in fretta una prima versione cliccabile, da provare con utenti reali."}, {"title": "Revisione e consolidamento", "body": "Sviluppatori esperti rivedono ogni riga, aggiungono test, sicurezza e un database solido e preparano tutto per la produzione."}, {"title": "Lancio e consegna", "body": "Pubblichiamo l'app, ti consegniamo codice e documentazione e restiamo disponibili per le modifiche."}],
        faq: [{"q": "Cos'è il vibe coding?", "a": "Il vibe coding è un modo di sviluppare software in cui gli sviluppatori descrivono cosa vogliono e gli strumenti AI scrivono gran parte del codice. In AppAmora sviluppatori esperti poi rivedono, testano e rifiniscono quel codice: hai la velocità dell'AI con la qualità di uno sviluppo professionale."}, {"q": "Il software fatto con il vibe coding è sicuro in produzione?", "a": "Sì, se viene revisionato come si deve. Ogni app che consegniamo passa da revisione del codice, test e controlli di sicurezza prima del lancio. L'AI accelera la scrittura, ma non sostituisce il giudizio di chi progetta."}, {"q": "Cosa si può sviluppare con il vibe coding?", "a": "MVP per nuove idee di prodotto, strumenti interni che sostituiscono i fogli di calcolo, portali clienti, sistemi di prenotazione, dashboard, landing page e integrazioni tra i servizi che già usi."}, {"q": "Quanto è veloce lo sviluppo con l'AI?", "a": "Un prototipo cliccabile richiede spesso giorni invece di settimane, e una prima versione in produzione qualche settimana. I tempi esatti dipendono dal progetto e sono indicati nel preventivo."}, {"q": "Di chi è il codice?", "a": "Tuo. Codice, repository e documentazione ti appartengono e qualsiasi sviluppatore può continuare a lavorarci."}, {"q": "Potete riprendere un'app iniziata con un altro strumento AI?", "a": "Sì. Se hai iniziato un'app con un generatore AI e ti sei bloccato, rivediamo il codice, sistemiamo ciò che non funziona e la prepariamo per utenti reali."}, {"q": "Potete sviluppare un MVP in una settimana?", "a": "Per un'idea mirata, sì: un primo MVP funzionante con le funzioni principali richiede di solito circa una settimana. I prodotti più grandi si pianificano a passi settimanali, così vedi progressi ogni settimana."}, {"q": "Cosa fa un'agenzia di vibe coding?", "a": "Un'agenzia di vibe coding usa strumenti AI per scrivere software più in fretta e sviluppatori esperti per progettarlo, rivederlo e metterlo in sicurezza. Hai la velocità dello sviluppo con l'AI senza i rischi di codice non revisionato."}],
        timeline:
          "Un MVP mirato richiede di solito circa una settimana. Una prima versione in produzione di una web app o di uno strumento interno richiede da 2 a 6 settimane, in base a funzioni e integrazioni. Alla fine di ogni settimana vedi una versione funzionante.",
        audience:
          "Per chi vuole mettere alla prova una nuova idea e per le aziende che lavorano tra fogli di calcolo, email e passaggi manuali che rallentano tutti. Il risultato: software funzionante in tempi brevi, a una frazione del costo di un progetto di sviluppo tradizionale.",
        examples: [{"title": "Sistema di prenotazione", "body": "Una piccola attività sostituisce un foglio condiviso con una semplice web app: i clienti prenotano, lo staff vede l'agenda e tutti ricevono conferme automatiche."}, {"title": "Strumento interno", "body": "Un negozio o un magazzino gestisce scorte, ordini e fornitori in un'unica dashboard invece che in cinque fogli di calcolo diversi."}, {"title": "MVP per una startup", "body": "Chi ha un'idea ottiene in pochi giorni un prodotto cliccabile da mostrare a investitori e primi utenti, e lo trasforma in un'app completa quando l'idea funziona."}],
        pricing:
          "I progetti di vibe coding hanno un preventivo su misura, in base a cosa deve fare il software. Puoi partire da un piccolo prototipo e decidere sullo sviluppo completo dopo averlo visto funzionare. Conosci sempre il prezzo prima di iniziare.",
        indexIntro:
          "Con il vibe coding sviluppiamo web app, strumenti interni e MVP con l'aiuto dell'AI; poi sviluppatori esperti li rivedono, li testano e li mettono online. Ottieni software vero e mantenibile in giorni o settimane, non in mesi.",
        deliverables: [
          "Un prototipo cliccabile, in tempi rapidi",
          "Web app e strumenti interni pronti per la produzione",
          "Landing page per una campagna o un lancio",
          "Integrazioni tra i servizi che usi",
          "Codice pulito che resta tuo",
          "Configurazione dell'hosting, documentazione e una call di consegna",
        ],
      },
      "ai-seo": {
        name: "AI SEO",
        summary: "Fatti trovare su Google e nelle risposte delle AI come ChatGPT, Gemini e Perplexity.",
        bullets: ["Audit SEO tecnico", "Contenuti strutturati per la ricerca AI", "SEO locale e multilingue"],
        description:
          "Sempre più persone fanno domande agli assistenti AI invece di scorrere i risultati di ricerca. L'AI SEO fa sì che la tua attività compaia in entrambi i posti: sistemiamo le basi tecniche, strutturiamo i contenuti in modo che motori di ricerca e modelli AI li capiscano e costruiamo la tua visibilità in ogni lingua in cui vendi.",
        seoTitle: "AI SEO: fatti trovare su Google e dalle AI | AppAmora",
        seoDescription: "AI SEO per piccole imprese: SEO tecnica, dati strutturati e contenuti per farti trovare su Google, ChatGPT e Perplexity. Prenota una call SEO gratuita.",
        headline: "AI SEO: fatti trovare su Google e nelle risposte AI",
        process: [{"title": "Audit", "body": "Analizziamo il sito, le parole chiave e i concorrenti e ti diamo una lista di interventi in ordine di priorità."}, {"title": "Basi tecniche", "body": "Sistemiamo velocità, indicizzazione, dati strutturati e versioni linguistiche, così i motori di ricerca capiscono ogni pagina."}, {"title": "Contenuti per persone e AI", "body": "Scriviamo pagine e articoli chiari, che rispondono alle domande dei clienti e che gli assistenti AI possono citare."}, {"title": "Misura e crescita", "body": "Seguiamo posizionamenti, traffico e contatti in Google Search Console e decidiamo insieme i passi successivi."}],
        faq: [{"q": "Cos'è l'AI SEO?", "a": "L'AI SEO è l'ottimizzazione per i motori di ricerca in un mondo in cui le persone chiedono anche agli assistenti AI, non solo a Google. Unisce la SEO classica a dati strutturati e contenuti chiari e citabili, così ChatGPT, Gemini e Perplexity possono capire e consigliare la tua attività."}, {"q": "La SEO tradizionale conta ancora?", "a": "Sì. Gli assistenti AI si basano molto su pagine già ben posizionate e tecnicamente solide. L'AI SEO parte da una buona base SEO, non la sostituisce."}, {"q": "Quando vedrò i risultati?", "a": "Le correzioni tecniche vengono recepite in giorni o settimane. Il posizionamento per parole chiave competitive cresce di solito in tre-sei mesi di lavoro costante."}, {"q": "Fate SEO in italiano e in albanese?", "a": "Sì. Ricerchiamo le parole chiave e scriviamo i contenuti per ogni lingua separatamente, invece di tradurre parola per parola, e configuriamo i segnali tecnici perché Google mostri a ogni visitatore la lingua giusta."}, {"q": "Potete garantire il primo posto su Google?", "a": "Nessuno può prometterlo onestamente: è Google a decidere il posizionamento. Noi lavoriamo con costanza su ciò che lo migliora, cioè qualità tecnica, contenuti utili e segnali locali, e ti mostriamo i risultati in Search Console."}, {"q": "Serve un nuovo sito per fare AI SEO?", "a": "Di solito no. La maggior parte dei miglioramenti si fa sul sito che hai già. Se è molto lento o difficile da aggiornare te lo diciamo, e un sito AppAmora è una delle opzioni."}, {"q": "Cos'è la generative engine optimization (GEO)?", "a": "La generative engine optimization prepara il tuo sito perché assistenti AI come ChatGPT, Gemini e Perplexity capiscano la tua attività e la citino nelle loro risposte. Si basa su contenuti chiari e verificabili, dati strutturati e una presenza coerente sul web."}, {"q": "Come faccio a far comparire la mia attività su ChatGPT?", "a": "Assicurati che le informazioni sulla tua attività siano chiare e coerenti ovunque: sul sito, nel Profilo dell'attività su Google e nelle directory. Pubblica pagine che rispondono alle domande reali dei clienti. Gli assistenti AI consigliano attività che riescono a trovare e di cui si fidano."}],
        timeline:
          "Audit e piano richiedono circa una settimana. Le correzioni tecniche seguono in 1-3 settimane e Google di solito le recepisce in giorni o settimane. Il posizionamento per parole chiave competitive e le citazioni nelle risposte AI crescono in 3-6 mesi di lavoro costante.",
        audience:
          "Per attività locali, negozi e aziende di servizi che vogliono più clienti da Google e dagli assistenti AI, in italiano, albanese, inglese o altre lingue. Il risultato: più persone ti trovano quando cercano e gli strumenti AI descrivono correttamente la tua attività.",
        examples: [{"title": "Attività locale", "body": "Un ristorante o uno studio compare su Google Maps e nelle ricerche locali, con orari corretti e un sito che Google capisce."}, {"title": "Negozio che vende in più paesi", "body": "Un e-commerce ottiene pagine separate e ben strutturate in italiano e in albanese, così ogni mercato trova la versione giusta."}, {"title": "Azienda di servizi", "body": "Una società di consulenza pubblica risposte chiare alle domande dei clienti, così ChatGPT e Perplexity possono citarla quando qualcuno chiede un consiglio."}],
        pricing:
          "L'AI SEO parte da un audit e da un piano chiaro con le priorità. Poi ricevi un preventivo fisso per il lavoro, in base alle dimensioni del sito e al numero di lingue. Se ti serve anche un nuovo sito, i nostri piani partono da {starterPrice} al mese.",
        indexIntro:
          "L'AI SEO fa trovare la tua attività su Google e nelle risposte di ChatGPT, Gemini e Perplexity. Sistemiamo le basi tecniche, aggiungiamo dati strutturati e scriviamo contenuti chiari in ogni lingua in cui vendi.",
        deliverables: [
          "Un audit tecnico con una lista di priorità chiara",
          "Dati strutturati per far capire la tua attività ai motori di ricerca",
          "Contenuti scritti per essere citati dagli assistenti AI",
          "SEO locale e ottimizzazione del Profilo dell'attività su Google",
          "SEO multilingue per EN, IT, SQ, DE e FR",
          "Google Search Console configurata, con report chiari sui progressi",
        ],
      },
    },
  },
  builder: {
    eyebrow: "Il builder AppAmora",
    title: "Scegli un template. Rendilo tuo. Senza codice.",
    subtitle:
      "Scegli uno dei sei design pronti, modifica slideshow e pagine, cambia lingua e raccogli iscritti — tutto da un'unica dashboard semplice.",
    cta: "Vedi tutti i template",
    templateAlt: "Template di sito web {name}: {description}",
    defaultBadge: "Predefinito",
    preview: "Anteprima",
    features: [
      { title: "Editor slideshow", body: "Carica, riordina e aggiungi didascalie alle slide." },
      { title: "5 lingue", body: "EN, IT, SQ, DE, FR — due con Starter, tutte e cinque con Pro." },
      { title: "Modulo iscrizioni", body: "Ogni iscrizione arriva nella lista della tua dashboard." },
      { title: "Colori e font", body: "Cambia lo stile di tutto il sito dalle Impostazioni." },
      { title: "Il tuo indirizzo", body: "Un sottodominio gratuito, oppure ti consegniamo il sito per il tuo dominio." },
    ],
  },
  templates: {
    "web-agency": { name: "Web Agency", description: "Studi, freelance, creativi" },
    restaurant: { name: "Ristorante e Bar", description: "Menu, prenotazioni, orari" },
    beauty: { name: "Bellezza e Benessere", description: "Saloni, spa, centri estetici" },
    professional: { name: "Servizi Professionali", description: "Avvocati, commercialisti, consulenti" },
    shop: { name: "Negozio Locale", description: "Vendita, prodotti, showroom" },
    fitness: { name: "Fitness e Sport", description: "Palestre, personal trainer, società sportive" },
  },
  templatesPage: {
    title: "Template per ogni tipo di attività",
    subtitle:
      "Ogni template include slideshow, pagine multilingue, modulo di iscrizione e pieno controllo su colori e font. Scegline uno e rendilo tuo.",
    comingSoon: "Le anteprime live arriveranno presto. Vuoi l'accesso anticipato? Iscriviti alla lista d'attesa.",
    waitlist: "Iscriviti alla lista d'attesa",
  },
  steps: {
    eyebrow: "Come funziona",
    title: "Online in tre passi.",
    stepLabel: "Passo",
    items: [
      {
        title: "Registrati e scegli un template",
        body: "Crea il tuo account con email o Google e scegli il design più adatto alla tua attività.",
      },
      {
        title: "Modifica dalla dashboard",
        body: "Cambia testi, slide, lingue, colori e font. Ogni modifica si vede subito.",
      },
      {
        title: "Vai online",
        body: "Pubblica su tuonome.appamora.com, oppure ricevi il sito finito per il tuo dominio.",
      },
    ],
  },
  pricing: {
    eyebrow: "Prezzi",
    title: "Provalo gratis per 2 settimane. Passa al livello successivo quando cresci.",
    subtitle: "Nessuna carta per iniziare. Inserisci i dati di pagamento solo alla fine della prova.",
    perMonth: "al mese",
    mostPopular: "Il più scelto",
    plans: {
      starter: {
        name: "Starter",
        tagline: "2 settimane gratis, poi",
        cta: "Inizia la prova gratuita",
        features: [
          "Prova gratuita di {trialDays} giorni",
          "Tutti i 6 template",
          "Fino a 6 pagine, 2 lingue",
          "Colori, font e slideshow di foto",
          "Modulo e lista iscritti",
          "Pulsante chat WhatsApp",
        ],
      },
      pro: {
        name: "Pro",
        tagline: "Per attività in crescita",
        cta: "Passa a Pro",
        features: [
          "Tutto ciò che c'è in Starter",
          "Pagine illimitate, tutte e 5 le lingue",
          "Nessun badge AppAmora",
          "3 accessi per il team",
          "Supporto prioritario + 1 ora di modifiche al mese",
          "Il tuo dominio (presto)",
        ],
      },
      custom: {
        name: "Chiavi in mano",
        tagline: "Agenti AI, app e SEO",
        price: "Su misura",
        priceNote: "Prezzo su richiesta",
        cta: "Contattaci",
        features: ["Agente AI su misura", "Web app in vibe coding", "Audit e piano AI SEO", "Supporto dedicato"],
      },
    },
    faqTitle: "Domande",
    faq: [
      {
        q: "Serve una carta per iniziare la prova?",
        a: "No. Puoi usare AppAmora per {trialDays} giorni senza dati di pagamento. Ti chiediamo una carta solo alla fine della prova, se decidi di continuare.",
      },
      {
        q: "Cosa succede dopo le 2 settimane?",
        a: "Il tuo sito resta salvato. Aggiungi un metodo di pagamento per mantenerlo online con Starter ({starterPrice}/mese) oppure passa a Pro ({proPrice}/mese).",
      },
      {
        q: "Posso usare il mio dominio?",
        a: "Sì, con Pro. I siti Starter sono online su un indirizzo gratuito tuonome.appamora.com.",
      },
      {
        q: "Posso disdire quando voglio?",
        a: "Sì. I piani sono mensili e puoi disdire in qualsiasi momento.",
      },
    ],
  },
  blog: {
    eyebrow: "Blog",
    title: "Appunti sull'AI per le imprese.",
    all: "Tutti gli articoli",
    byline: "Di {author}",
    readingTime: "{minutes} min di lettura",
    back: "Torna al blog",
    empty: "Ancora nessun articolo — torna a trovarci presto.",
    /** Shown when the post is not written in the page language; keyed by the language it is written in. */
    onlyIn: {
      en: "Questo articolo per ora è disponibile solo in inglese.",
      it: "Questo articolo per ora è disponibile solo in italiano.",
      sq: "Questo articolo per ora è disponibile solo in albanese.",
    },
  },
  about: {
    eyebrow: "Chi è AppAmora",
    title: "Tecnologia che le piccole imprese possono davvero usare.",
    body: "Crediamo che ogni attività meriti una presenza online moderna e strumenti AI — senza i costi di un'agenzia né mesi per imparare. AppAmora unisce agenti AI, sviluppo software rapido e visibilità nei motori di ricerca, e li rende accessibili a tutti.",
    story: "[LA TUA STORIA — chi sei, dove ti trovi e perché hai fondato AppAmora.]",
    valuesTitle: "In cosa crediamo",
    values: [
      { title: "Prima di tutto semplice", body: "Se serve un manuale, non abbiamo finito di progettarlo." },
      { title: "Prezzi onesti", body: "Strumenti professionali a un prezzo a cui una piccola impresa può dire di sì." },
      { title: "Multilingue di natura", body: "Pensato per attività che parlano ai clienti in più di una lingua." },
    ],
    follow: "Seguici",
  },
  contact: {
    phoneLabel: "Telefono",
    emailLabel: "Email",
    areaLabel: "Dove lavoriamo",
    area: "Siamo a Tirana, in Albania. Lavoriamo con aziende in Albania, in Italia e in tutta Europa, in italiano, inglese e albanese.",
    nextTitle: "Cosa succede dopo che ci scrivi",
    nextSteps: ["Leggiamo il tuo messaggio e ti rispondiamo con eventuali domande.", "Fissiamo una call gratuita per capire la tua attività e di cosa hai bisogno.", "Ricevi un piano scritto con preventivo fisso e tempi. Senza impegno."],
    eyebrow: "Contatti",
    title: "Raccontaci il tuo progetto",
    subtitle: "Di solito rispondiamo entro un giorno lavorativo.",
    emailUs: "Oppure scrivici a",
    form: {
      name: "Nome",
      email: "Email",
      interest: "Mi interessa",
      message: "Messaggio",
      submit: "Invia messaggio",
      privacyNote: "Usiamo i tuoi dati solo per risponderti. Leggi la nostra {privacy}.",
      privacyLink: "Informativa sulla privacy",
      sending: "Invio in corso…",
      success: "Grazie! Il tuo messaggio è stato inviato. Ti risponderemo presto.",
      errors: {
        name: "Inserisci il tuo nome.",
        email: "Inserisci un indirizzo email valido.",
        message: "Scrivi un messaggio di almeno 10 caratteri.",
        generic: "Qualcosa è andato storto. Riprova o scrivici direttamente via email.",
      },
    },
    interests: {
      AI_AGENTS: "Agenti AI",
      VIBE_CODING: "Vibe Coding",
      AI_SEO: "AI SEO",
      WEBSITE_BUILDER: "Builder di siti (lista d'attesa)",
      OTHER: "Altro",
    },
  },
  ctaBand: {
    title: "Pronto a far crescere la tua attività con l'AI?",
    body: "Inizia con un sito gratuito o parlaci di un progetto su misura.",
    primary: "Prova gratis",
    secondary: "Parliamone",
  },
  footer: {
    tagline: "Agenti AI, vibe coding e AI SEO per piccole imprese.",
    services: "Servizi",
    platform: "Piattaforma",
    company: "Azienda",
    rights: "Tutti i diritti riservati.",
    social: "AppAmora su {network}",
  },
  legal: {
    nav: "Pagine legali",
    privacy: "Informativa sulla privacy",
    terms: "Termini e condizioni",
    updated: "Ultimo aggiornamento: {date}",
  },
  auth: {
    metaTitle: "Accedi",
    title: "Bentornato",
    subtitle: "Accedi al tuo account AppAmora.",
    panelTitle: "La tua attività online. Costruita con intelligenza, gestita da te.",
    panelBody: "Gestisci sito, messaggi e contenuti da un'unica dashboard semplice.",
    email: "Email",
    password: "Password",
    signIn: "Accedi",
    signingIn: "Accesso in corso…",
    google: "Continua con Google",
    orEmail: "oppure con email",
    noAccount: "Non hai ancora un account?",
    startTrial: "Inizia la prova gratuita",
    recaptcha: "Protetto da reCAPTCHA. Si applicano le {privacy} e i {terms} di Google.",
    privacy: "Norme sulla privacy",
    terms: "Termini di servizio",
    errors: {
      invalid: "Email o password errate.",
      tooMany: "Troppi tentativi. Attendi un minuto e riprova.",
      network: "Impossibile raggiungere il server. Controlla la connessione e riprova.",
      forbidden: "Questo account non ha accesso alla dashboard.",
      googleNoAccount: "Non esiste un account per questo indirizzo Google.",
      generic: "Accesso non riuscito. Riprova.",
    },
  },
  notFound: {
    title: "Pagina non trovata",
    body: "La pagina che cerchi non esiste o è stata spostata.",
    home: "Torna alla home",
  },
};

export default it;

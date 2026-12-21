var json_cause_caporetto = {
  "titolo_rapporto": "Le cause della disfatta",
  "timbro": "Riservato",
  "riferimento": "1917/CAP-08",
  "introduzione": "Caporetto non ha una causa sola. Gli storici parlano di errori italiani e di una preparazione austro-tedesca eccezionale.",
  "dati": [
    { "chiave": "Chi attacca", "valore": "14ª Armata austro-tedesca, creata apposta per l'offensiva" },
    { "chiave": "Dove", "valore": "Alta valle dell'Isonzo, tra Plezzo e Tolmino" },
    { "chiave": "Settore colpito", "valore": "2ª Armata italiana (generale Luigi Capello)" },
    { "chiave": "Meteo", "valore": "Pioggia e nebbia fitta, che coprono l'avanzata nemica" }
  ],
  "liste": [
    {
      "titolo": "Debolezze italiane",
      "voci": [
        "Esercito stremato da undici battaglie dell'Isonzo in poco più di due anni.",
        "Disciplina durissima: punizioni severe, decimazioni e licenze molto rare.",
        "Difesa mal organizzata: truppe troppo avanzate in prima linea e riserve troppo lontane.",
        "Comandi in disaccordo: Cadorna e Capello non concordavano sul modo di difendere il fronte.",
        "Artiglieria che in alcuni settori non intervenne al momento decisivo."
      ]
    },
    {
      "titolo": "Punti di forza austro-tedeschi",
      "voci": [
        "Rinforzi tedeschi arrivati in gran segreto da altri fronti.",
        "Bombardamento breve e improvviso, con granate a gas contro cui le maschere italiane proteggevano poco.",
        "Truppe d'assalto che avanzano nei fondovalle e aggirano i capisaldi in quota.",
        "Sorpresa tattica: l'attacco era atteso, ma non nel punto e con quella forza."
      ]
    },
    {
      "titolo": "Clima morale e politico",
      "voci": [
        "Agosto 1917: papa Benedetto XV definisce la guerra «inutile strage».",
        "Agosto 1917: a Torino la rivolta del pane viene repressa con decine di morti.",
        "Stanchezza diffusa tra i soldati e sfiducia verso i comandi."
      ]
    }
  ]
};

var json_protagonisti = {
  "titolo_rapporto": "Protagonisti e testimoni",
  "timbro": "Personale",
  "riferimento": "1917/CAP-09",
  "introduzione": "Chi decise, chi attaccò, chi raccontò. Tra gli ufficiali di quei giorni ci sono nomi che ritroveremo nella storia del Novecento.",
  "dati": [
    { "chiave": "Luigi Cadorna", "valore": "Capo di stato maggiore dell'esercito italiano dal 1914. Esonerato nei primi giorni di novembre 1917." },
    { "chiave": "Luigi Capello", "valore": "Comandante della 2ª Armata, quella travolta dall'attacco. Allontanato dopo la battaglia." },
    { "chiave": "Pietro Badoglio", "valore": "Comandante del XXVII Corpo d'armata, nel settore di Tolmino. La sua artiglieria tacque nelle ore decisive. Diventa poi vice di Diaz." },
    { "chiave": "Armando Diaz", "valore": "Succede a Cadorna, ricostruisce il morale dell'esercito e tiene il Piave." },
    { "chiave": "Vittorio Emanuele Orlando", "valore": "Presidente del Consiglio dal 30 ottobre 1917." },
    { "chiave": "Otto von Below", "valore": "Generale tedesco, comanda la 14ª Armata austro-tedesca." },
    { "chiave": "Konrad Krafft von Dellmensingen", "valore": "Capo di stato maggiore della 14ª Armata, pianifica l'offensiva." },
    { "chiave": "Svetozar Boroević", "valore": "Comandante delle forze austro-ungariche sull'Isonzo." },
    { "chiave": "Erwin Rommel", "valore": "Tenente del battaglione da montagna del Württemberg, conquista il Matajur. Sarà il famoso feldmaresciallo della seconda guerra mondiale." }
  ],
  "liste": [
    {
      "titolo": "Testimoni e letteratura",
      "voci": [
        "Carlo Emilio Gadda: ufficiale degli alpini, viene catturato dopo lo sfondamento e racconta tutto nel «Giornale di guerra e di prigionia».",
        "Ernest Hemingway: in «Addio alle armi» (1929) descrive la ritirata di Caporetto, ma arrivò sul fronte italiano solo nel 1918.",
        "Emilio Lussu: «Un anno sull'altipiano» parla dell'altopiano di Asiago nel 1916, non di Caporetto. Dal libro è tratto il film «Uomini contro» di Rosi (1970).",
        "Erwin Rommel: racconta l'attacco al Matajur in «Infanterie greift an» (1937)."
      ]
    }
  ]
};

var json_morti1GM = {
  "titolo_rapporto": "Rapporto Perdite - Stime Ufficiali",
  "timbro": "Segreto",
  "riferimento": "1917/CAP-10",
  "introduzione": "I numeri della guerra e quelli, drammatici, di poche settimane tra ottobre e novembre 1917.",
  "dati": [
    { "chiave": "Soldati Mobilitati", "valore": "Circa 65.000.000" },
    { "chiave": "Totale Vittime (Militari)", "valore": "Oltre 8.500.000" },
    { "chiave": "Totale Feriti", "valore": "Oltre 21.000.000" },
    { "chiave": "Perdite Italia (Militari)", "valore": "Circa 650.000 caduti, 947.000 feriti" }
  ],
  "grafico": {
    "titolo": "Perdite italiane a Caporetto (stime)",
    "barre": [
      { "nome": "Morti", "valore": 10000, "testo": "circa 10.000" },
      { "nome": "Feriti", "valore": 30000, "testo": "circa 30.000" },
      { "nome": "Prigionieri", "valore": 265000, "testo": "circa 265.000", "evidenza": true },
      { "nome": "Sbandati", "valore": 350000, "testo": "circa 350.000" }
    ],
    "nota": "I morti furono relativamente pochi: Caporetto fu soprattutto un crollo dell'organizzazione, con enormi perdite di prigionieri e materiale."
  },
  "liste": [
    {
      "titolo": "Perdite Materiale (Stima Caporetto)",
      "voci": [
        "Artiglieria persa: c.a 3.150 pezzi",
        "Mitragliatrici perse: c.a 3.000",
        "Fucili persi: c.a 300.000"
      ]
    },
    {
      "titolo": "Conseguenze sul territorio",
      "voci": [
        "Occupazione di gran parte del Friuli e di una parte del Veneto.",
        "Oltre 400.000 civili costretti a lasciare le proprie case."
      ]
    }
  ]
};

var json_glossario = {
  "titolo_rapporto": "Glossario",
  "timbro": "Consultabile",
  "riferimento": "1917/CAP-11",
  "introduzione": "Le parole chiave del dossier, spiegate in modo semplice.",
  "dati": [
    { "chiave": "Isonzo", "valore": "Fiume tra Italia e Slovenia attuali, lungo il quale si combatterono dodici battaglie." },
    { "chiave": "Sfondamento", "valore": "Rottura della linea nemica in un punto, da cui l'esercito avanza." },
    { "chiave": "Truppe d'assalto", "valore": "Reparti d'élite (in tedesco Sturmtruppen) addestrati a infiltrarsi dietro le linee nemiche." },
    { "chiave": "Gas", "valore": "Sostanze chimiche tossiche lanciate con le granate. A Caporetto si usò il fosgene." },
    { "chiave": "Sbandati", "valore": "Soldati che, rotti i reparti, si ritirano da soli e senza ordini." },
    { "chiave": "Decimazione", "valore": "Punizione che consisteva nel fucilare un soldato ogni dieci di un reparto." },
    { "chiave": "Ripiegamento", "valore": "Ritirata ordinata dell'esercito verso una linea più sicura." },
    { "chiave": "Bollettino", "valore": "Comunicato ufficiale del Comando Supremo sull'andamento della guerra." },
    { "chiave": "Linea del Piave", "valore": "Nuovo fronte difensivo italiano dopo Caporetto, sul fiume Piave e sul Monte Grappa." },
    { "chiave": "Ragazzi del '99", "valore": "I giovani nati nel 1899, chiamati alle armi a diciotto anni dopo la disfatta." },
    { "chiave": "Commissione d'inchiesta", "valore": "Gruppo di persone incaricato dal governo di stabilire le responsabilità di Caporetto." }
  ]
};

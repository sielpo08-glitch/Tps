var elenco = ["storia_1914", "storia_italia", "storia_isonzo", "storia_1917", "storia_attacco", "storia_ritirata", "storia_piave", "cause_caporetto", "protagonisti", "morti1GM", "glossario"];

var indirizzi = {};
for (var i = 0; i < elenco.length; i++) {
  var testoJson = JSON.stringify(window["json_" + elenco[i]]);
  indirizzi[elenco[i]] = URL.createObjectURL(new Blob([testoJson], { type: "application/json" }));
}

var menu = document.getElementById("tipoDati");
var rapporto = document.getElementById("rapporto");
var foglio = document.getElementById("foglio");
var contatore = document.getElementById("contatore");
var bottonePrecedente = document.getElementById("precedente");
var bottoneSuccessivo = document.getElementById("successivo");
var numeroRichiesta = 0;

function caricaDossier(url) {
  numeroRichiesta++;
  var questaRichiesta = numeroRichiesta;
  rapporto.innerHTML = '<p class="messaggio">[ Elaborazione richiesta tramite telegrafo... ]</p>';

  var xhr = new XMLHttpRequest();
  xhr.open("GET", url, true);

  xhr.onload = function () {
    if (questaRichiesta == numeroRichiesta) {
      if (xhr.status == 200) {
        try {
          var dati = JSON.parse(xhr.responseText);
          mostraRapporto(dati);
        } catch (e) {
          rapporto.innerHTML = '<p class="errore">[ ERRORE: Decrittazione fallita. ]</p>';
        }
      } else {
        rapporto.innerHTML = '<p class="errore">[ ERRORE: Comunicazione interrotta. ]</p>';
      }
    }
  };

  xhr.onerror = function () {
    if (questaRichiesta == numeroRichiesta) {
      rapporto.innerHTML = '<p class="errore">[ ERRORE DI RETE CRITICO ]</p>';
    }
  };

  setTimeout(function () {
    xhr.send();
  }, 400);
}

function creaDati(righe) {
  var html = "";
  for (var i = 0; i < righe.length; i++) {
    html += '<div class="riga-dato">';
    html += '<span class="chiave">' + righe[i].chiave + "</span>";
    html += '<span class="valore">' + righe[i].valore + "</span>";
    html += "</div>";
  }
  return html;
}

function creaStoria(blocchi) {
  var html = '<div class="storia">';
  for (var i = 0; i < blocchi.length; i++) {
    if (typeof blocchi[i] == "string") {
      html += "<p>" + blocchi[i] + "</p>";
    } else if (blocchi[i].file) {
      html += '<figure class="mappa"><a href="' + blocchi[i].file + '" target="_blank">';
      html += '<img src="' + blocchi[i].file + '" alt="' + blocchi[i].didascalia + '"></a>';
      html += "<figcaption>" + blocchi[i].didascalia + " (clicca per ingrandire)</figcaption></figure>";
    } else if (blocchi[i].citazione) {
      html += '<blockquote class="citazione">«' + blocchi[i].citazione + "»";
      html += '<span class="fonte-citazione">' + blocchi[i].fonte + "</span></blockquote>";
    }
  }
  html += "</div>";
  return html;
}

function creaLista(titolo, voci) {
  var html = '<section class="blocco"><h3>' + titolo + '</h3><ul class="sottolista">';
  for (var i = 0; i < voci.length; i++) {
    html += "<li>" + voci[i] + "</li>";
  }
  html += "</ul></section>";
  return html;
}

function creaCronologia(eventi) {
  var html = '<section class="blocco"><h3>Diario degli eventi</h3><div class="cronologia">';
  for (var i = 0; i < eventi.length; i++) {
    html += '<div class="evento">';
    html += '<span class="data-evento">' + eventi[i].data + "</span>";
    html += "<span>" + eventi[i].testo + "</span>";
    html += "</div>";
  }
  html += "</div></section>";
  return html;
}

function creaGrafico(grafico) {
  var massimo = 0;
  for (var i = 0; i < grafico.barre.length; i++) {
    if (grafico.barre[i].valore > massimo) {
      massimo = grafico.barre[i].valore;
    }
  }

  var html = '<section class="blocco"><h3>' + grafico.titolo + "</h3>";
  for (var j = 0; j < grafico.barre.length; j++) {
    var larghezza = (grafico.barre[j].valore / massimo) * 100;
    var classe = "barra";
    if (grafico.barre[j].evidenza) {
      classe = "barra evidenza";
    }
    html += '<div class="riga-barra">';
    html += '<div class="etichetta-barra"><span>' + grafico.barre[j].nome + "</span><span>" + grafico.barre[j].testo + "</span></div>";
    html += '<div class="pista"><div class="' + classe + '" style="--w:' + larghezza + '%"></div></div>';
    html += "</div>";
  }
  if (grafico.nota) {
    html += '<p class="nota">' + grafico.nota + "</p>";
  }
  html += "</section>";
  return html;
}

function mostraRapporto(dati) {
  var html = '<div class="testata">';
  html += "<div>";
  html += '<h2 class="titolo-rapporto">' + dati.titolo_rapporto + "</h2>";
  html += '<div class="riferimento">Rif. ' + dati.riferimento + "</div>";
  html += "</div>";
  html += '<div class="timbro-doc">' + dati.timbro + "</div>";
  html += "</div>";

  if (dati.introduzione) {
    html += '<p class="introduzione">' + dati.introduzione + "</p>";
  }

  if (dati.storia) {
    html += creaStoria(dati.storia);
  }

  if (dati.dati) {
    html += '<section class="blocco"><h3>Scheda riassuntiva</h3>' + creaDati(dati.dati) + "</section>";
  }

  if (dati.citazione) {
    html += '<blockquote class="citazione">«' + dati.citazione.testo + "»";
    html += '<span class="fonte-citazione">' + dati.citazione.fonte + "</span></blockquote>";
  }

  if (dati.grafico) {
    html += creaGrafico(dati.grafico);
  }

  if (dati.cronologia) {
    html += creaCronologia(dati.cronologia);
  }

  if (dati.liste) {
    for (var i = 0; i < dati.liste.length; i++) {
      html += creaLista(dati.liste[i].titolo, dati.liste[i].voci);
    }
  }

  html += '<div class="fine">FINE RAPPORTO - [DOCUMENTO VERIFICATO]</div>';

  rapporto.innerHTML = html;
}

function aggiornaControlli() {
  var posizione = menu.selectedIndex;

  if (posizione == 0) {
    contatore.innerHTML = "Nessun documento aperto";
  } else {
    contatore.innerHTML = "Documento " + posizione + " di " + elenco.length;
  }

  bottonePrecedente.disabled = posizione <= 1;
  bottoneSuccessivo.disabled = posizione >= elenco.length;
}

function apriDocumento() {
  var scelta = menu.value;
  if (scelta != "" && indirizzi[scelta]) {
    caricaDossier(indirizzi[scelta]);
    aggiornaControlli();
    if (window.innerWidth < 768) {
      foglio.scrollIntoView();
    }
  }
}

menu.onchange = apriDocumento;

bottonePrecedente.onclick = function () {
  menu.selectedIndex = menu.selectedIndex - 1;
  apriDocumento();
};

bottoneSuccessivo.onclick = function () {
  menu.selectedIndex = menu.selectedIndex + 1;
  apriDocumento();
};

var indirizzi = {
  dati1GM: URL.createObjectURL(new Blob([JSON.stringify(json_dati1GM)], { type: "application/json" })),
  morti1GM: URL.createObjectURL(new Blob([JSON.stringify(json_morti1GM)], { type: "application/json" })),
  cronologia_caporetto: URL.createObjectURL(new Blob([JSON.stringify(json_cronologia_caporetto)], { type: "application/json" }))
};

function caricaDossier(url) {
  var rapporto = document.getElementById("rapporto");
  rapporto.innerHTML = '<p class="messaggio">[ Elaborazione richiesta tramite telegrafo... ]</p>';

  var xhr = new XMLHttpRequest();
  xhr.open("GET", url, true);

  xhr.onload = function () {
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
  };

  xhr.onerror = function () {
    rapporto.innerHTML = '<p class="errore">[ ERRORE DI RETE CRITICO ]</p>';
  };

  xhr.send();
}

function creaLista(titolo, elenco) {
  var html = '<br><div class="riga-dato"><span class="chiave">' + titolo + '</span></div><ul class="sottolista">';
  for (var i = 0; i < elenco.length; i++) {
    html += "<li>" + elenco[i] + "</li>";
  }
  html += "</ul>";
  return html;
}

function mostraRapporto(dati) {
  var rapporto = document.getElementById("rapporto");
  var html = '<h2 class="titolo-rapporto">' + dati.titolo_rapporto + "</h2>";

  for (var i = 0; i < dati.dati.length; i++) {
    html += '<div class="riga-dato">';
    html += '<span class="chiave">' + dati.dati[i].chiave + ":</span>";
    html += '<span class="valore">' + dati.dati[i].valore + "</span>";
    html += "</div>";
  }

  if (dati.note_aggiuntive) {
    html += creaLista("Note Aggiuntive:", dati.note_aggiuntive);
  }

  if (dati.dettaglio_equipaggiamento_caporetto) {
    html += creaLista("Perdite Materiale (Stima Caporetto):", dati.dettaglio_equipaggiamento_caporetto);
  }

  if (dati.eventi_salienti) {
    html += creaLista("Diario Eventi Salienti:", dati.eventi_salienti);
  }

  html += '<div class="fine">FINE RAPPORTO - [DOCUMENTO VERIFICATO]</div>';

  rapporto.innerHTML = html;
}

var menu = document.getElementById("tipoDati");
menu.onchange = function () {
  var scelta = menu.value;
  if (scelta != "" && indirizzi[scelta]) {
    caricaDossier(indirizzi[scelta]);
  }
};

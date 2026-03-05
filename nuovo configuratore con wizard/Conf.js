let prezzoBase = 0;
let prezzoFinale = 0;
let prezzoVetroFinale = 0;

function prezzo(primo, secondo, costoMq) {
  let totMq = primo * secondo;
  let metratura = totMq / 1000000;

  if (document.getElementById("ante").value == "2" && metratura < 1.80) {
    metratura = 1.80;
  } else if (metratura < 1.50) {
    metratura = 1.50;
  }

  return metratura * costoMq;
}

function prezzoVetro(primo, secondo, costoMq, camera) {
  let totMq = primo * secondo;
  let metratura = totMq / 1000000;
  return metratura * costoMq + (metratura * camera);
}

// --- WIZARD NAVIGATION ---
function mostraSezione(n) {
  document.querySelectorAll('.sezione').forEach(s => s.classList.remove('visibile'));
  document.querySelectorAll('.step').forEach(s => {
    s.classList.remove('attivo');
    s.classList.remove('completato');
  });

  document.getElementById('sezione-' + n).classList.add('visibile');
  document.getElementById('step-' + n).classList.add('attivo');

  for (let i = 1; i < n; i++) {
    document.getElementById('step-' + i).classList.add('completato');
  }

  window.scrollTo(0, 0);
}

document.addEventListener("DOMContentLoaded", function () {

  // NAVIGAZIONE
  document.getElementById('avanti-1').addEventListener('click', () => {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!nome || !email) {
      alert('Inserisci almeno nome e email del cliente.');
      return;
    }
    mostraSezione(2);
  });

  document.getElementById('indietro-2').addEventListener('click', () => mostraSezione(1));
  document.getElementById('avanti-2').addEventListener('click', () => {
    if (!prezzoBase) {
      alert('Calcola prima il prezzo dei profili.');
      return;
    }
    mostraSezione(3);
  });

  document.getElementById('indietro-3').addEventListener('click', () => mostraSezione(2));
  document.getElementById('avanti-3').addEventListener('click', () => {
    if (!prezzoFinale) {
      alert('Calcola prima i supplementi.');
      return;
    }
    mostraSezione(4);
  });

  document.getElementById('indietro-4').addEventListener('click', () => mostraSezione(3));
  document.getElementById('avanti-4').addEventListener('click', () => {
    if (!prezzoVetroFinale) {
      alert('Calcola prima il prezzo dei vetri.');
      return;
    }

    // Popola riepilogo
    const totale = prezzoFinale + prezzoVetroFinale;
    document.getElementById('riepilogo-cliente').textContent = document.getElementById('nome').value;
    document.getElementById('riepilogo-email').textContent = document.getElementById('email').value;
    document.getElementById('riepilogo-prodotto').textContent =
      document.getElementById('marchio').value.toUpperCase() + ' — ' +
      document.getElementById('tipo').value;
    document.getElementById('riepilogo-profilo').textContent = '€ ' + prezzoFinale.toFixed(2);
    document.getElementById('riepilogo-vetri').textContent = '€ ' + prezzoVetroFinale.toFixed(2);
    document.getElementById('lastPrice').textContent = '€ ' + totale.toFixed(2);

    mostraSezione(5);
  });

  document.getElementById('indietro-5').addEventListener('click', () => mostraSezione(4));

  // --- CALCOLI ---
  document.getElementById("calcola").addEventListener("click", () => {
    let larghezza = parseFloat(document.getElementById("larghezza").value);
    let altezza = parseFloat(document.getElementById("altezza").value);

    if (isNaN(larghezza) || isNaN(altezza)) {
      alert("Inserisci larghezza e altezza valide.");
      return;
    }

    let costoMqCorrente = 210;

    if (document.getElementById("tipo").value == "porta" && document.getElementById("ante").value == "1") {
      costoMqCorrente -= 16;
    }

    if (document.getElementById("ante").value == "2" && document.getElementById("tipo").value == "porta") {
      costoMqCorrente += 54.3;
    } else if (document.getElementById("ante").value == "2") {
      costoMqCorrente += 39;
    }

    if (document.getElementById("tipologia").value == "scorrevole") {
      costoMqCorrente += 10;
    }

    if (document.getElementById("marchio").value === "aluk") {
      costoMqCorrente *= 1.22;
    }

    prezzoBase = prezzo(larghezza, altezza, costoMqCorrente);
    document.getElementById("output").textContent = prezzoBase.toFixed(2);
  });

  document.getElementById("calcolaAggiunzioni").addEventListener("click", () => {
    prezzoFinale = prezzoBase;

    const serratura = document.getElementById("serratura").value;
    if (serratura == "cilindroStandard") {
      prezzoFinale += 145;
      document.getElementById("kit").value = "no";
    } else if (serratura == "riarmoAutomatico") {
      prezzoFinale += 180;
      document.getElementById("kit").value = "no";
    }

    if (document.getElementById("kit").value == "si" && document.getElementById("marchio").value == "aluk") {
      prezzoFinale += 180;
    } else if (document.getElementById("kit").value == "si") {
      prezzoFinale += 150;
    }

    const colore = document.getElementById("colore").value;
    if (colore == "tintaUnita") {
      prezzoFinale *= 1.08;
    } else if (colore == "legno") {
      prezzoFinale *= 1.15;
    }

    document.getElementById("outputFinale").textContent = prezzoFinale.toFixed(2);
  });

  document.getElementById("calcolaVetro").addEventListener("click", () => {
    let larghezzaVetro = parseFloat(document.getElementById("larghezza").value);
    let altezzaVetro = parseFloat(document.getElementById("altezza").value);

    let costoVetro = 98;
    let costoCamera = 12;

    if (document.getElementById("marchio").value == "aluk") {
      costoCamera = 16;
    }

    if (document.getElementById("triplo").value == "si") {
      costoVetro = costoVetro * 1.30;
      costoCamera = costoCamera * 2;
    }

    const tipologiaVetro = document.getElementById("tipoVetro").value;
    if (tipologiaVetro == "6t") {
      costoVetro += 50;
    } else if (tipologiaVetro == "44.1") {
      costoVetro += 30;
    }

    if (document.getElementById("ornamento").value == "satinato") {
      costoVetro += 9;
    } else if (document.getElementById("ornamento").value == "decorato") {
      costoVetro += 20;
    }

    prezzoVetroFinale = prezzoVetro(larghezzaVetro, altezzaVetro, costoVetro, costoCamera);
    document.getElementById("outputVetri").textContent = prezzoVetroFinale.toFixed(2);
  });

  // --- INVIO FINALE ---
  document.getElementById("lastButton").addEventListener("click", () => {
    const totale = prezzoFinale + prezzoVetroFinale;

    fetch('https://hook.eu1.make.com/wl6qjvwnrw1ojwep7ghq2tegcff394z2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome_cliente: document.getElementById("nome").value,
        telefono: document.getElementById("telefono").value,
        email: document.getElementById("email").value,
        indirizzo: document.getElementById("indirizzo").value,
        nome_opp: document.getElementById("nome").value + ' — ' + document.getElementById("marchio").value.toUpperCase(),
        prodotti: [
          { nome: document.getElementById("tipo").value + ' ' + document.getElementById("marchio").value, prezzo: prezzoFinale.toFixed(2) },
          { nome: "Vetri", prezzo: prezzoVetroFinale.toFixed(2) }
        ],
        trasporto: "0.00",
        totale: totale.toFixed(2)
      })
    }).then(() => {
      alert('Preventivo inviato con successo!');
    }).catch(() => {
      alert('Errore durante l\'invio. Riprova.');
    });
  });

});
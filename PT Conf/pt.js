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
    const cognome = document.getElementById('cognome').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!nome || !cognome || !email) {
      alert('Inserisci almeno nome, cognome e email del cliente.');
      return;
    }
    mostraSezione(2);
  });

  document.getElementById('indietro-2').addEventListener('click', () => mostraSezione(1));
  document.getElementById('avanti-2').addEventListener('click', () => mostraSezione(3));

  document.getElementById('indietro-3').addEventListener('click', () => mostraSezione(2));
  document.getElementById('avanti-3').addEventListener('click', () => {
    const eta = document.getElementById('eta').value.trim();
    const altezza = document.getElementById('altezza').value.trim();
    const peso = document.getElementById('peso').value.trim();
    if (!eta || !altezza || !peso) {
      alert('Inserisci età, altezza e peso.');
      return;
    }

    // Popola riepilogo
    document.getElementById('r-nome').textContent = document.getElementById('nome').value;
    document.getElementById('r-cognome').textContent = document.getElementById('cognome').value;
    document.getElementById('r-email').textContent = document.getElementById('email').value;
    document.getElementById('r-telefono').textContent = document.getElementById('telefono').value || '—';
    document.getElementById('r-sesso').textContent = document.getElementById('sesso').value;
    document.getElementById('r-obiettivo').textContent = document.getElementById('obiettivo').value;
    document.getElementById('r-sessioni').textContent =
      document.getElementById('sessioni').value + ' sessioni / ' +
      document.getElementById('durata').value;
    document.getElementById('r-corporeo').textContent =
      eta + ' anni — ' + altezza + ' cm — ' + peso + ' kg';
    document.getElementById('r-esperienza').textContent = document.getElementById('esperienza').value;
    document.getElementById('r-note').textContent = document.getElementById('note').value || '—';

    mostraSezione(4);
  });

  document.getElementById('indietro-4').addEventListener('click', () => mostraSezione(3));

  // INVIO
  document.getElementById('invia').addEventListener('click', () => {
    fetch('https://hook.eu1.make.com/wl6qjvwnrw1ojwep7ghq2tegcff394z2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tipo: 'personal_trainer',
        nome_cliente: document.getElementById('nome').value,
        cognome: document.getElementById('cognome').value,
        telefono: document.getElementById('telefono').value,
        email: document.getElementById('email').value,
        sesso: document.getElementById('sesso').value,
        obiettivo: document.getElementById('obiettivo').value,
        sessioni_settimana: document.getElementById('sessioni').value,
        durata_sessione: document.getElementById('durata').value,
        eta: document.getElementById('eta').value,
        altezza: document.getElementById('altezza').value,
        peso: document.getElementById('peso').value,
        esperienza: document.getElementById('esperienza').value,
        note: document.getElementById('note').value
      })
    }).then(() => {
      alert('Scheda cliente salvata con successo!');
    }).catch(() => {
      alert('Errore durante il salvataggio. Riprova.');
    });
  });

});

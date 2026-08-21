<template>
  <div class="container">
    <h1>Cos'è una PWA?</h1>
    
    <p>
      Una <strong>Progressive Web App (PWA)</strong> è un'applicazione web che utilizza le moderne 
      funzionalità del browser per offrire un'esperienza utente simile a quella di un'applicazione nativa, 
      ma accessibile direttamente tramite URL.
    </p>

    <div class="grid">
      <section class="card">
        <h3>Vantaggi</h3>
        <ul>
          <li><strong>Offline:</strong> Funziona anche senza connessione grazie al Service Worker.</li>
          <li><strong>Installazione:</strong> Può essere aggiunta alla home screen senza passare dagli store.</li>
          <li><strong>Sicurezza:</strong> L'obbligo di <em>HTTPS</em> protegge i dati in transito.</li>
          <li><strong>Aggiornamenti:</strong> Si aggiorna automaticamente senza intervento dell'utente.</li>
        </ul>
      </section>

      <section class="card">
        <h3>Svantaggi</h3>
        <ul>
          <li><strong>Funzionalità limitate:</strong> Non ha pieno accesso a tutto l'hardware (es. alcune API specifiche).</li>
          <li><strong>Consumo batteria:</strong> Può essere meno ottimizzata rispetto a un'app nativa.</li>
          <li><strong>Browser Compatibility:</strong> Alcune funzionalità potrebbero non essere supportate da tutti i browser.</li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.container { padding: 20px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
.card { background: #f9f9f9; padding: 20px; border-radius: 8px; border-left: 5px solid #42b983; }
h3 { color: #2c3e50; border-bottom: 2px solid #ddd; padding-bottom: 10px; }
li { margin-bottom: 10px; }
</style>
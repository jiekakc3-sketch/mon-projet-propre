<template>
  <div class="container">
    <h1>Sicurezza Avanzata nelle PWA</h1>
    
    <p>
      Oltre all'obbligo di <strong>HTTPS</strong>, la sicurezza delle PWA si gioca sulla configurazione 
      del <strong>Service Worker</strong> e sulla gestione della cache.
    </p>

    <div class="security-grid">
      <section class="card">
        <h3>Meccanismi di Sicurezza</h3>
        <ul>
          <li><strong>HTTPS:</strong> Impedisce attacchi <em>Man-in-the-Middle</em> (MitM).</li>
          <li><strong>Scope Isolato:</strong> Il Service Worker opera in un contesto isolato dalla pagina principale.</li>
          <li><strong>Subresource Integrity:</strong> Verifica l'integrità dei file caricati da terze parti.</li>
        </ul>
      </section>

      <section class="card">
        <h3>Potenziali Vulnerabilità</h3>
        <ul>
          <li><strong>Cache Poisoning:</strong> Se il Service Worker non è protetto, un attaccante potrebbe servire file malevoli dal cache.</li>
          <li><strong>XSS (Cross-Site Scripting):</strong> Una vulnerabilità nella pagina principale può compromettere il Service Worker.</li>
          <li><strong>Data Leakage:</strong> Gestione errata dei dati salvati in <em>IndexedDB</em>.</li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.container { padding: 20px; }
.security-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
.card { background: #f9f9f9; padding: 20px; border-radius: 8px; border-left: 5px solid #e74c3c; }
h3 { color: #c0392b; border-bottom: 2px solid #ddd; padding-bottom: 10px; }
</style>
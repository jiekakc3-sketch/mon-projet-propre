<template>
  <div id="app">
    <!-- Barre de navigation -->
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/pagina-due">Teoria PWA 2</router-link>
      <router-link to="/visualizzazione">Visualizzazione Dati</router-link>
      <router-link to="/gestione">Gestione Dati (CRUD)</router-link>
    </nav>

    <!-- Ici s'affichent tes pages (PaginaUno, Due, Visualizzazione, Gestione) -->
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
/* Style global pour éviter le fond blanc triste */
body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f0f2f5; /* Un gris très clair professionnel */
  color: #333;
}

/* Style de la barre de navigation */
nav {
  background-color: #2c3e50; /* Bleu foncé type entreprise */
  padding: 1rem;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

nav a {
  color: white;
  margin: 0 15px;
  text-decoration: none;
  font-weight: 600;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background 0.3s;
}

nav a:hover {
  background-color: #34495e;
}

/* Style pour mettre en évidence la page active */
nav a.router-link-active {
  background-color: #42b983; /* Vert Vue.js */
}

/* Conteneur principal pour les pages */
main {
  max-width: 900px;
  margin: 20px auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}
</style>
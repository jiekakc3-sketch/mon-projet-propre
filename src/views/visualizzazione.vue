<template>
  <div class="container">
    <h1>Visualizzazione Dati</h1>
    
    <button @click="chargerDonnees" class="btn-load">Carica Dati</button>

    <div v-if="data.length === 0" class="empty-state">
      <p>Fare clic sul pulsante per caricare i dati.</p>
    </div>

    <ul v-else class="data-list">
      <li v-for="item in data" :key="item.id" class="data-item">
        <strong>{{ item.nome }}</strong> : {{ item.valore }} €
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// On crée une liste vide au départ
const data = ref([]);


const chargerDonnees = () => {
  data.value = [
    { id: 1, nome: "Computer portatile", valore: 899 },
    { id: 2, nome: "Mouse wireless", valore: 25 },
    { id: 3, nome: "Tastiera meccanica", valore: 75 }
  ];
};
</script>

<style scoped>
.container { padding: 20px; font-family: sans-serif; }
.btn-load { 
  background-color: #42b983; 
  color: white; 
  border: none; 
  padding: 10px 20px; 
  border-radius: 5px; 
  cursor: pointer; 
  margin-bottom: 20px;
}
.btn-load:hover { background-color: #3aa876; }
.data-list { list-style: none; padding: 0; }
.data-item { 
  background: white; 
  padding: 12px; 
  margin-bottom: 8px; 
  border-radius: 5px; 
  border-left: 5px solid #42b983; 
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
.empty-state { color: #666; font-style: italic; }
</style>
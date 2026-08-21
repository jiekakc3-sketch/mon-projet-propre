<template>
  <div class="container">
    <h1>Gestione Dati (CRUD)</h1>
    
    <div class="form-container">
      <input v-model="nuovoElemento" placeholder="Nome prodotto..." />
      <button @click="editingIndex === -1 ? aggiungi() : salva()" class="btn-action">
        {{ editingIndex === -1 ? 'Aggiungi' : 'Salva Modifica' }}
      </button>
    </div>

    <ul>
      <li v-for="(item, index) in lista" :key="index" class="list-item">
        <span>{{ item }}</span>
        <div>
          <button @click="modifica(index)" class="btn-edit">Modifica</button>
          <button @click="rimuovi(index)" class="btn-delete">Elimina</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const lista = ref([]);
const nuovoElemento = ref('');
const editingIndex = ref(-1);

// Initialisation avec des données par défaut
onMounted(() => {
  lista.value = ['Computer portatile', 'Mouse wireless', 'Tastiera meccanica'];
});

const aggiungi = () => {
  if (nuovoElemento.value.trim()) {
    lista.value.push(nuovoElemento.value);
    nuovoElemento.value = '';
  }
};

const modifica = (index) => {
  editingIndex.value = index;
  nuovoElemento.value = lista.value[index];
};

const salva = () => {
  lista.value[editingIndex.value] = nuovoElemento.value;
  nuovoElemento.value = '';
  editingIndex.value = -1;
};

const rimuovi = (index) => {
  lista.value.splice(index, 1);
};
</script>

<style scoped>
.container { padding: 20px; }
.form-container { margin-bottom: 20px; display: flex; gap: 10px; }
input { padding: 8px; border: 1px solid #ccc; border-radius: 4px; flex-grow: 1; }
.btn-action { background: #42b983; color: white; border: none; padding: 8px 16px; cursor: pointer; border-radius: 4px; }
.list-item { display: flex; justify-content: space-between; padding: 10px; background: white; margin-bottom: 5px; border-radius: 4px; border-left: 4px solid #2c3e50; }
.btn-edit { background: #f39c12; color: white; border: none; padding: 5px 10px; margin-right: 5px; cursor: pointer; }
.btn-delete { background: #e74c3c; color: white; border: none; padding: 5px 10px; cursor: pointer; }
</style>
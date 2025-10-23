<template>
  <div class="container">
    <h2>Добавить путешествие</h2>
    <form @submit.prevent="addItinerary">
      <input v-model="title" placeholder="Название страны" required />
      <input v-model="budget" placeholder="Бюджет" type="number" required />
      <input v-model="date" type="date" required />

      <input type="file" accept="image/*" @change="onFileChange" />
      <div v-if="preview" class="preview">
        <img :src="preview" />
      </div>

      <h3>Выбери место на карте:</h3>
      <div ref="mapContainer" class="map"></div>

      <button type="submit">Сохранить</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import L from 'leaflet'
import { useRouter } from 'vue-router'

const title = ref('')
const budget = ref('')
const date = ref('')
const preview = ref(null)
const mapContainer = ref(null)
const router = useRouter()

let map
let marker
let selectedLocation = { lat: null, lng: null }

const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => (preview.value = e.target.result)
    reader.readAsDataURL(file)
  }
}

onMounted(() => {
  // 📍 Карта по умолчанию — Алматы
  map = L.map(mapContainer.value).setView([43.238949, 76.889709], 5)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map)

  map.on('click', (e) => {
    selectedLocation = e.latlng
    if (!marker) {
      marker = L.marker(e.latlng).addTo(map)
    } else {
      marker.setLatLng(e.latlng)
    }
  })
})

const addItinerary = () => {
  const itineraries = JSON.parse(localStorage.getItem('itineraries')) || []
  itineraries.push({
    id: Date.now(),
    title: title.value,
    budget: budget.value,
    date: date.value,
    image: preview.value,
    location: selectedLocation
  })
  localStorage.setItem('itineraries', JSON.stringify(itineraries))
  router.push('/itineraries')
}
</script>

<style scoped>
.map {
  width: 100%;
  height: 300px;
  margin: 10px 0;
  border-radius: 10px;
  border: 1px solid #ccc;
}
.preview img {
  max-width: 100%;
  margin-top: 10px;
  border-radius: 10px;
}
</style>

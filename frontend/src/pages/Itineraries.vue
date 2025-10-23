<template>
  <div class="container">
    <h2>Мои маршруты</h2>

    <div class="cards">
      <div v-for="trip in itineraries" :key="trip.id" class="card">
        <img v-if="trip.image" :src="trip.image" alt="Фото" />
        <h3>{{ trip.title }}</h3>
        <p>Бюджет: {{ trip.budget }} ₸</p>
        <p>Дата: {{ trip.date }}</p>
        <button @click="removeTrip(trip.id)">Удалить</button>
      </div>
    </div>

    <h2>Карта всех маршрутов</h2>
    <div ref="mapContainer" class="map"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import L from 'leaflet'

const itineraries = ref([])
const mapContainer = ref(null)
let map

onMounted(() => {
  itineraries.value = JSON.parse(localStorage.getItem('itineraries')) || []

  map = L.map(mapContainer.value).setView([43.238949, 76.889709], 3)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map)

  itineraries.value.forEach(trip => {
    if (trip.location && trip.location.lat) {
      const marker = L.marker([trip.location.lat, trip.location.lng]).addTo(map)
      marker.bindPopup(`<b>${trip.title}</b><br>Бюджет: ${trip.budget} ₸<br>${trip.date}`)
    }
  })
})

const removeTrip = (id) => {
  itineraries.value = itineraries.value.filter(t => t.id !== id)
  localStorage.setItem('itineraries', JSON.stringify(itineraries.value))
  location.reload()
}
</script>

<style scoped>
.map {
  width: 100%;
  height: 400px;
  margin-top: 20px;
  border-radius: 10px;
}
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.card {
  width: 200px;
  background: #f8f8f8;
  padding: 10px;
  border-radius: 10px;
  text-align: center;
}
.card img {
  width: 100%;
  border-radius: 10px;
}
</style>

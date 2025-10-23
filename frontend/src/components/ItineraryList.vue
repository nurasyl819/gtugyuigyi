<template>
  <div>
    <h2>Itineraries</h2>
    <ul>
      <li v-for="it in itineraries" :key="it._id">
        {{ it.title }} - {{ it.description }}
      </li>
    </ul>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useUserStore } from '../stores/user'

export default {
  setup() {
    const itineraries = ref([])
    const userStore = useUserStore()

    const fetchItineraries = async () => {
      const res = await axios.get('http://localhost:3000/api/itinerary', {
        headers: { Authorization: `Bearer ${userStore.token}` }
      })
      itineraries.value = res.data
    }

    onMounted(fetchItineraries)
    return { itineraries }
  }
}
</script>

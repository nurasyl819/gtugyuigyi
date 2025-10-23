<template>
  <div>
    <h2>Create Itinerary</h2>
    <input v-model="title" placeholder="Title" />
    <textarea v-model="description" placeholder="Description"></textarea>
    <button @click="createItinerary">Create</button>
  </div>
</template>

<script>
import axios from 'axios'
import { useUserStore } from '../stores/user'

export default {
  setup() {
    const userStore = useUserStore()
    const title = ref('')
    const description = ref('')

    const createItinerary = async () => {
      try {
        await axios.post('http://localhost:3000/api/itinerary', 
          { title: title.value, description: description.value },
          { headers: { Authorization: `Bearer ${userStore.token}` } }
        )
        alert('Itinerary created!')
        title.value = ''
        description.value = ''
      } catch (err) {
        alert('Failed to create itinerary')
      }
    }

    return { title, description, createItinerary }
  }
}
</script>

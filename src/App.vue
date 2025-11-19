<script setup>
import { ref, onMounted } from 'vue'
import PostCard from './Component/PostCard.vue'
import PostService from './Service/postService.js'

const posts = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    posts.value = await PostService.getAllPost()
  } catch (error) {
    console.error('Erro ao carregar posts:', error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
  <div>
    <h1>Lista de Posts</h1>

    <!-- se ainda estiver carregando -->
    <div v-if="loading">Carregando posts...</div>

    <!-- quando já tiver posts -->
    <PostCard 
      v-for="post in posts" 
      :key="post.id" 
      :userId="post.userId" 
      :title="post.title" 
      :body="post.body" 
    />
  </div>
</template>

<style scoped></style>

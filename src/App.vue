<script setup lang="ts">
import '@/assets/styles/index.css'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import ProfileList from './components/ProfileList.vue'
import { useProfileStore } from '@/stores/profile'
const profileStore = useProfileStore()
</script>

<template>
  <div class="max-w-10/12 mx-auto px-3.5">
    <header class="mb-3.5">
      <div class="flex mb-3">
        <h1 class="text-3xl mr-3 font-bold">Учётные записи</h1>
        <button type="button" class="button" v-on:click="profileStore.addEmptyProfile">
          <font-awesome-icon icon="fa-solid fa-plus" />
        </button>
      </div>
      <div class="flex items-center bg-gray-300 p-3">
        <span class="mr-4">
          <font-awesome-icon icon="fa-regular fa-circle-question" size="2x" />
        </span>
        <p>Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;</p>
      </div>
    </header>

    <ProfileList />
  </div>
</template>

<style scoped></style>

<script setup lang="ts">
import ProfileItem from './ProfileItem.vue'
import { useProfileStore } from '@/stores/profile'
const profileStore = useProfileStore()

profileStore.$subscribe(
  (mutation, state) => {
    // Фильтруем пустые профили перед сохранением
    const filteredProfiles = state.profiles.filter((profile) =>
      profile.type === 'local' ? profile.login && profile.password : profile.login,
    )
    localStorage.setItem('profiles', JSON.stringify(filteredProfiles))
  },
  { deep: true },
)
</script>
<template>
  <table class="w-full">
    <thead>
      <tr class="*:text-gray-400 *:px-1">
        <td class="text-left">Метки</td>
        <td class="text-left">Тип записи</td>
        <td class="text-left">Логин</td>
        <td class="text-left">Пароль</td>
        <td class="text-left"></td>
      </tr>
    </thead>
    <tbody>
      <ProfileItem
        v-for="item in profileStore.getProfiles"
        :key="item.id"
        :id="item.id"
        :mark="item.mark"
        :type="item.type"
        :login="item.login"
        :password="item.password"
        @update="profileStore.updateProfile"
        @delete="profileStore.deleteProfile(item.id)"
      />
    </tbody>
  </table>
</template>

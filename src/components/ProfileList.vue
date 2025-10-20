<script setup lang="ts">
import { ref } from 'vue';
import ProfileItem from './ProfileItem.vue'
const profiles = ref([
  {
    id: 1,
    mark: 'xxx',
    type: 'ldap',
    login: '123',
    password: '222222222',
  },
  {
    id: 2,
    mark: 'xxx',
    type: 'local',
    login: '1232',
    password: '222222222',
  },
])
</script>
<template>
  <table class="w-full">
    <thead class="table-header-group">
      <tr class="table-row *:text-gray-400 *:px-1">
        <td class="table-cell text-left">Метки</td>
        <td class="table-cell text-left">Тип записи</td>
        <td class="table-cell text-left">Логин</td>
        <td class="table-cell text-left">Пароль</td>
        <td class="table-cell text-left"></td>
      </tr>
    </thead>
    <tbody class="table-row-group">
      <ProfileItem
        v-for="item in profiles"
        :key="item.id"
        :id="item.id"
        :mark="item.mark"
        :type="item.type"
        :login="item.login"
        :password="item.password"
      />
    </tbody>
  </table>
</template>

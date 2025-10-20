<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { ref, reactive } from 'vue'

defineProps({
  id: Number,
  mark: String,
  type: String,
  login: String,
  password: String,
})

const options = reactive({
  local: 'Локальная',
  ldap: 'LDAP',
})

const selected = ref(options.local)
const passIsHidden = ref(true)

</script>
<template>
  <tr class="table-row *:p-1">
    <td class="table-cell">
      <input class="input" type="text" name="mark" :value="mark" />
    </td>
    <td class="table-cell">
      <select class="input" name="type" v-model="selected">
        <option v-for="(option, key, index) in options" :key="index" :selected="key === type">
          {{ option }}
        </option>
      </select>
    </td>
    <td class="table-cell" :colspan="selected === options.ldap ? '2' : ''">
      <input class="input" type="text" name="login" :value="login" />
    </td>
    <td class="table-cell relative" v-if="selected === options.local">
      <font-awesome-icon
        icon="fa-regular fa-eye-slash"
        class="absolute top-3 right-3 cursor-pointer"
        size="xl"
        v-on:click="passIsHidden = !passIsHidden"
      />
      <input
        class="input"
        :type="passIsHidden ? 'password' : 'text'"
        name="password"
        :value="password"
      />
    </td>
    <td class="table-cell">
      <button type="button" class="cursor-pointer" :data-profile-id="id">
        <font-awesome-icon icon="fa-regular fa-trash-can" size="lg" />
      </button>
    </td>
  </tr>
</template>

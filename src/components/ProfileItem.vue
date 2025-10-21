<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { ref, reactive, computed } from 'vue'

const props = defineProps({
  id: String,
  mark: String,
  type: String,
  login: String,
  password: String,
})

const emit = defineEmits(['delete'])

const passIsHidden = ref(true)

const options = {
  local: 'Локальная',
  ldap: 'LDAP',
}

const inputs = reactive({
  id: props.id,
  mark: props.mark,
  selected: props.type,
  login: { value: props.login, isValid: false },
  password: { value: props.password, isValid: false },
})

const inputStatusClass = computed(() => ({
  'border-red-400':
    !inputs.login.isValid || (inputs.selected === 'local' ? !inputs.password.isValid : false)
}))

const validateInputs = (e: Event) => {
  const target = e.target as HTMLInputElement
  switch (target.name) {
    case 'login':
    case 'password':
      inputs[target.name].isValid = target.checkValidity()
      break
  }
}

const onTypeChange = () => {
  if (inputs.selected === 'ldap') {
    inputs.password.value = ''
    inputs.password.isValid = true
  }
}
</script>
<template>
  <tr class="*:p-1">
    <td>
      <input
        placeholder="XXX"
        class="input"
        type="text"
        name="mark"
        v-model="inputs.mark"
        max="50"
      />
    </td>
    <td>
      <select class="input" name="type" v-model="inputs.selected" @blur="onTypeChange">
        <option v-for="(option, key, index) in options" :key="index" :value="key">
          {{ option }}
        </option>
      </select>
    </td>
    <td :colspan="inputs.selected === 'ldap' ? '2' : '1'">
      <input
        placeholder="Введите логин"
        class="input"
        :class="inputStatusClass"
        required
        max="100"
        type="text"
        name="login"
        v-model="inputs.login.value"
        @blur="validateInputs"
      />
    </td>
    <td class="relative" v-if="inputs.selected === 'local'">
      <font-awesome-icon
        icon="fa-regular fa-eye-slash"
        class="absolute top-3 right-3 cursor-pointer"
        size="xl"
        v-on:click="passIsHidden = !passIsHidden"
      />
      <input
        placeholder="Введите пароль"
        class="input"
        :class="inputStatusClass"
        required
        max="100"
        name="password"
        :type="passIsHidden ? 'password' : 'text'"
        v-model="inputs.password.value"
        @blur="validateInputs"
      />
    </td>
    <td>
      <button type="button" class="cursor-pointer" v-on:click="emit('delete')">
        <font-awesome-icon icon="fa-regular fa-trash-can" size="lg" />
      </button>
    </td>
  </tr>
</template>

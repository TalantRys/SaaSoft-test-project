import { defineStore } from 'pinia'

export type Profile = {
  id: string
  mark: Array<object>
  type: string
  login: string
  password: string
}
export const useProfileStore = defineStore('profileStore', {
  state: () => {
    const data = localStorage.getItem('profiles')
    const stored = data ? JSON.parse(data) : []
    // Фильтруем пустые профили при инициализации
    const filteredStored = stored.filter((profile: Profile) =>
      profile.type === 'local' ? profile.login && profile.password : profile.login,
    )
    return {
      profiles: filteredStored as Profile[],
    }
  },
  getters: {
    getProfiles(): Profile[] {
      return this.profiles
    },
  },
  actions: {
    addEmptyProfile() {
      this.profiles.push({
        id: crypto.randomUUID(),
        mark: [],
        type: 'local',
        login: '',
        password: '',
      })
    },
    updateProfile(values: Profile) {
      const index = this.profiles.findIndex((item) => item.id === values.id)
      this.profiles[index] = values
    },
    deleteProfile(id: string) {
      this.profiles = this.profiles.filter((item) => item.id !== id)
    },
  },
})

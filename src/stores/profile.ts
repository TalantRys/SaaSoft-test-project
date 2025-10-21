import { defineStore } from 'pinia'

export type Profile = {
  id: string
  mark: string
  type: string
  login: string
  password: string
}
export const useProfileStore = defineStore('profileStore', {
  state: () => ({
    profiles: [] as Profile[],
  }),
  getters: {
    getProfiles(): Profile[] {
      return this.profiles
    },
  },
  actions: {
    addEmptyProfile() {
      this.profiles.push({
        id: crypto.randomUUID(),
        mark: '',
        type: 'local',
        login: '',
        password: '',
      })
    },
    deleteProfile(id: string) {
      this.profiles = this.profiles.filter((item) => item.id !== id)
    },
  },
})

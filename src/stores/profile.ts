import { defineStore } from 'pinia'

export type Profile = {
  id: number
  mark: string
  type: string
  login: string
  password: string
}
export const useProfileStore = defineStore('profileStore', {
  state: () => ({
    profiles: [] as Profile[],
    default: {
      id: Date.now(),
      mark: '',
      type: 'local',
      login: '',
      password: '',
    } as Profile,
  }),
  getters: {
    getProfiles(): Profile[] {
      return this.profiles
    },
  },
  actions: {
    addEmptyProfile() {

      this.profiles.push(this.default)
    },
  },
})

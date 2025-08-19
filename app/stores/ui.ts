import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    drawer: true,
    rail: true,
  }),
  actions: {
    toggleDrawer() {
      this.drawer = !this.drawer
    },
    setDrawer(v: boolean) {
      this.drawer = v
    },
    toggleRail() {
      this.rail = !this.rail
    },
  },
})


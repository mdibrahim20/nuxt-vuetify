<!-- layouts/default.vue -->
<script setup lang="ts">
import { useUiStore } from '~/stores/ui'
import AppSideBar from '~/components/AppSideBar.vue'
import AppFooter from '~/components/AppFooter.vue'
const ui = useUiStore()
</script>

<template>
  <v-app>
    <AppNavBar/>
    <AppSideBar />
    <v-main>
      <v-container fluid class="py-4">
        <slot />
      </v-container>
    </v-main>
    <AppFooter/>
  </v-app>
</template>

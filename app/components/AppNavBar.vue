<!-- components/AppNavBar.vue -->
<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()

// Pretend user (replace with your auth store)
interface User {
  name: string
  email: string
  avatarUrl?: string
}
const user: User = {
  name: 'Oxde ... 91d4', // placeholder like your screenshot
  email: 'admin@shiru.example',
}

const emit = defineEmits<{
  (e: 'logout'): void
  (e: 'notifications'): void
}>()
</script>

<template>
  <v-app-bar app flat height="56" color="grey-lighten-4" density="comfortable" class="px-2" elevation="2">
    <!-- Left section: burger + logo -->
    <v-btn icon variant="text" @click="ui.toggleDrawer()">
      <v-icon>mdi-menu</v-icon>
    </v-btn>

    <div class="d-flex flex-column align-center ga-1 nav-left">
      <NuxtLink to="/" class="d-flex flex-column align-center text-decoration-none flex-shrink-0">
        <v-img src="../../logo_0000769804.webp" alt="Shiru" :width="59" :height="34" cover class="mb-1 logo" />
      </NuxtLink>
    </div>

    <v-spacer />

    <!-- Right section: user + history -->
    <div class="d-flex align-center ga-2">
      <v-menu location="bottom end" open-on-hover>
        <template #activator="{ props }">
          <v-btn v-bind="props" elevation="2" variant="text" class="px-2">
            <v-avatar size="28" class="mr-2">
              <v-img src="/icons/ethereum.png" alt="User avatar" />
            </v-avatar>

            <div class="d-none d-sm-flex flex-column text-left">
              <span class="text-body-2 font-weight-bold text-high-emphasis">
                {{ user.name }}
              </span>
            </div>

            <v-icon size="12" class="ml-2">mdi-content-copy</v-icon>
          </v-btn>
        </template>

        <v-list density="comfortable">
          <v-list-item title="Profile" prepend-icon="mdi-account" />
          <v-list-item title="Settings" prepend-icon="mdi-cog-outline" />
          <v-list-item title="Sign out" prepend-icon="mdi-logout" append-icon="mdi-history" @click="emit('logout')" />
        </v-list>
      </v-menu>

      <v-btn elevation="2" color="warning" variant="flat" aria-label="History">
        <v-icon size="25">mdi-history</v-icon>
      </v-btn>
    </div>
  </v-app-bar>
</template>

<style scoped>
.text-high-emphasis {
  color: rgba(var(--v-theme-on-surface), 0.87);
}

.text-medium-emphasis {
  color: rgba(var(--v-theme-on-surface), 0.6);
}

.text-caption {
  line-height: 1;
}
</style>

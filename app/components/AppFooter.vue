<script setup lang="ts">
// No logic needed for now, but you could add props later
</script>

<template>
  <v-footer app class="app-footer" elevation="0" height="auto">
    <v-container fluid class="pa-0">
      <!-- Top border -->
      <div class="border-top"></div>

      <!-- Social row -->
      <div class="d-flex justify-center ga-8 py-3">
        <v-btn
          variant="text"
          size="small"
          class="footer-link"
          href="#"
        >
          <v-icon size="20" class="mr-1">mdi-earth</v-icon>
          日本
        </v-btn>
        <v-btn
          variant="text"
          size="small"
          class="footer-link"
          href="#"
        >
          <v-icon size="20" class="mr-1">mdi-web</v-icon>
          World
        </v-btn>
        <v-btn
          variant="text"
          size="small"
          class="footer-link"
          href="https://twitter.com"
          target="_blank"
        >
          <v-icon size="20" class="mr-1">mdi-twitter</v-icon>
          Twitter
        </v-btn>
      </div>

      <!-- Copyright -->
      <div class="text-center text-caption py-2">
        © 2022 SHIRUSHI Inc. All rights reserved.
      </div>
    </v-container>
  </v-footer>
</template>

<style scoped>
.app-footer {
  background-color: white;
  flex-direction: column;
  padding: 0;
}

/* Top border */
.border-top {
  border-top: 1px solid #ddd;
  width: 100%;
}

/* Links */
.footer-link {
  text-transform: none; /* keep original casing */
  color: rgba(0, 0, 0, 0.87) !important;
  font-size: 0.875rem;
  font-weight: 400;
}
.footer-link:hover {
  color: #ff9800 !important; /* orange on hover */
}
</style>

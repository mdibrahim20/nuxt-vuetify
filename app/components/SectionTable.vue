<script setup lang="ts">
import { ref } from 'vue'

type Header = { title: string; key: string; align?: 'start' | 'center' | 'end'; sortable?: boolean }
type Item = Record<string, any>

const props = withDefaults(defineProps<{
    title: string
    icon?: string
    color?: string
    headers: Header[]
    items: Item[]
    itemsPerPageOptions?: number[]
    dense?: boolean
    rightActionText?: string
    loading?: boolean
    itemKey?: string
}>(), {
    icon: 'mdi-clipboard-text-outline',
    color: 'primary',
    itemsPerPageOptions: () => [5, 10, 25],
    dense: false,
    rightActionText: '',
    loading: false,
    itemKey: 'id',
})

const ipp = ref(props.itemsPerPageOptions[0] || 5)
</script>


<template>
    <v-card elevation="2" rounded="lg">
         
        <v-toolbar :color="color" density="comfortable" rounded="lg" class="px-4">
            <v-toolbar-title class="d-flex align-center">
                <v-icon size="20" class="mr-2">{{ icon }}</v-icon>
                {{ title }}
            </v-toolbar-title>

            <v-spacer />
 
            <slot name="header-right" />
        </v-toolbar>

       
        <div v-if="rightActionText" class="d-flex justify-center my-3">
            <v-btn variant="tonal" size="small">{{ rightActionText }}</v-btn>
        </div>


        <v-data-table :headers="headers as any" :items="items" v-model:items-per-page="ipp"
            :items-per-page-options="itemsPerPageOptions" :density="dense ? 'comfortable' : 'default'" hover
            show-current-page :item-key="itemKey"  
            :loading="loading"
            >
        </v-data-table>

    </v-card>
</template>

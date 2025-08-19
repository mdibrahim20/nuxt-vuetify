<!-- pages/version/index.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'

type VersionRow = {
    id: number
    updatedAt: string
    system: string
    version: string
    featureVersion: string
}

const search = ref('')
const itemsPerPage = ref(5)

const headers = [
    { title: '操作', key: 'actions', sortable: false, align: 'start' },
    { title: '更新日時', key: 'updatedAt' },
    { title: 'システム名', key: 'system' },
    { title: 'バージョン', key: 'version' },
    { title: '機能アップデートバージョン', key: 'featureVersion' },
] as const

const rows = ref<VersionRow[]>([
    { id: 1, updatedAt: '2024/05/31 16:22', system: 'SHIRUSHI App', version: '2.0.0', featureVersion: '2.0.0' },
    { id: 2, updatedAt: '2024/04/11 10:01', system: 'SBC', version: '1.00', featureVersion: '1.00' },
    { id: 3, updatedAt: '2024/04/06 12:45', system: 'SMB2', version: '2.00.00', featureVersion: '2.00.00' },
    { id: 4, updatedAt: '2024/04/06 12:44', system: 'SMB', version: '1.00.00', featureVersion: '1.00.00' },
    { id: 5, updatedAt: '2024/04/06 12:44', system: 'SMA', version: '1.00.00', featureVersion: '1.00.00' },
    { id: 6, updatedAt: '2024/04/01 09:11', system: 'SMF', version: '1.03.09', featureVersion: '1.00.00' },
])

const filtered = computed(() => {
    const q = search.value.trim().toLowerCase()
    if (!q) return rows.value
    return rows.value.filter(r =>
        [r.updatedAt, r.system, r.version, r.featureVersion]
            .some(v => String(v).toLowerCase().includes(q)),
    )
})

function onAdd() {

}
function onEdit(item: VersionRow) {
}
function onExport() {
}
function onRefresh() {
}
</script>

<template>
    <v-container fluid class="pa-4  d-flex justify-center">
       
        <v-card elevation="2" rounded="lg" min-width="1200px">
            <v-app-bar flat color="white" elevation="2" density="default">
                <v-app-bar-title class="d-flex align-center">
                    <v-icon size="20" class="mr-2">mdi-account</v-icon>
                    バージョン管理
                </v-app-bar-title>

                <v-spacer />

                <v-tooltip text="エクスポート" location="bottom" class="mt-80">
                    <template #activator="{ props }">
                        <v-btn rounded="sm" v-bind="props" icon size="36" color="warning" variant="flat"
                            @click="onExport">
                            <v-icon>mdi-file-export-outline</v-icon>
                        </v-btn>
                    </template>
                </v-tooltip>

                <v-tooltip text="更新" location="bottom">
                    <template #activator="{ props }">
                        <v-btn rounded="sm" v-bind="props" icon size="36" class="ml-2" color="warning" variant="flat"
                            @click="onRefresh">
                            <v-icon>mdi-refresh</v-icon>
                        </v-btn>
                    </template>
                </v-tooltip>
            </v-app-bar>
            <v-toolbar flat color="white" style="margin-top: 80px;">
                <v-spacer />
                <v-text-field v-model="search" placeholder="Search" variant="underlined" density="comfortable"
                    hide-details single-line clearable append-inner-icon="mdi-magnify"
                    style="max-width: 520px; min-width: 320px;" />
            </v-toolbar>
            <v-toolbar flat color="white">
                <v-spacer />
                <v-btn rounded="xl" color="error" variant="flat" @click="onAdd">
                    <v-icon start>mdi-plus-circle-outline</v-icon>
                    データ追加
                </v-btn>
            </v-toolbar>
            <v-divider />

            <v-data-table :headers="headers as any" :items="filtered" v-model:items-per-page="itemsPerPage"
                item-key="id" hover show-current-page :items-per-page-options="[5, 10, 25]" density="default">
                <!-- 操作 -->
                <template #item.actions="{ item }">
                    <v-btn variant="text" icon @click="onEdit(item as VersionRow)">
                        <v-icon>mdi-pencil</v-icon>
                    </v-btn>
                </template>

                <!-- Add vertical padding to each cell with Vuetify utility classes -->
                <template #item.updatedAt="{ value }">
                    <div class="py-3 px-2">{{ value }}</div>
                </template>
                <template #item.system="{ value }">
                    <div class="py-3 px-2">{{ value }}</div>
                </template>
                <template #item.version="{ value }">
                    <div class="py-3 px-2">{{ value }}</div>
                </template>
                <template #item.featureVersion="{ value }">
                    <div class="py-3 px-2">{{ value }}</div>
                </template>

                <!-- Optional: no-data -->
                <template #no-data>
                    <v-sheet class="pa-6 text-medium-emphasis text-center" color="transparent">
                        データがありません
                    </v-sheet>
                </template>
            </v-data-table>

        </v-card>
    </v-container>
</template>
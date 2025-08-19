<script setup lang="ts">
import SectionTable from '../../components/SectionTable.vue'
import { ref } from 'vue'

/** ------- Sample headers & items (replace with real data) ------- */
const rewardHeaders = [
    { title: 'シンボル価格', key: 'symbol' },
    { title: '現在値', key: 'price' },
    { title: '日変動', key: 'change' },
    { title: 'SBC/USDロック', key: 'lock' },
    { title: 'SBC/USD', key: 'sbcusd' },
    { title: 'USDT/JPY', key: 'usdtjpy' },
    { title: 'リワード条件', key: 'cond' },
    { title: 'リワード条件(JPY)', key: 'condJpy' },
    { title: '1台あたりリワード', key: 'perUnit' },
    { title: '1台あたりリワード(JPY)', key: 'perUnitJpy' },
    { title: '1単価更新日付', key: 'updated' },
    { title: '3単価差異割合', key: 'delta' },
]
const rewardItems: any[] = [] // empty → shows “No data available”

const logHeaders = [
    { title: '日時', key: 'date' },
    { title: 'マーケティング設定名', key: 'name' },
    { title: '取引開始', key: 'start' },
    { title: 'シンボル', key: 'symbol' },
    { title: 'エラー', key: 'error' },
    { title: 'ログメッセージ', key: 'message' },
]
const logItems: any[] = [] // empty

type TableHeader = {
    title: string
    key: string
    sortable?: boolean
    align?: 'start' | 'center' | 'end'
}

const workerHeaders: TableHeader[] = [
    { title: 'サービス名', key: 'service' },
    { title: 'ワーカーステータス', key: 'status' },
    { title: '前日稼働有無', key: 'worked' },
    { title: 'ワーカー数', key: 'count', align: 'end' },
]
const workerItems = ref([
    { id: 1, service: '全件', status: '稼働中', worked: '有り', count: 13776 },
    { id: 2, service: '全件', status: '準備中', worked: '有り', count: 684 },
    { id: 3, service: '全件', status: '停止中', worked: '有り', count: 138 },
    { id: 4, service: '年関与入', status: '稼働中', worked: '有り', count: 12835 },
    { id: 5, service: '年関与入', status: '準備中', worked: '有り', count: 50 },
    { id: 6, service: '年関与入', status: '停止中', worked: '有り', count: 1 },
    { id: 7, service: '月関与入', status: '稼働中', worked: '有り', count: 938 },
])



const ordersHeaders: TableHeader[] = [
    { title: '顧客ID', key: 'cid' },
    { title: '顧客名', key: 'customer' },
    { title: '台数', key: 'qty', align: 'end' },
]

const ordersItems = [
    { cid: 6290, customer: '帝国アパートテスト株式会社', qty: 3 },
    { cid: 6301, customer: '万舟 舟代子', qty: 1 },
]
</script>

<template>
    <v-container fluid class="pa-4  d-flex justify-center">

        <v-app>
            <SectionTable title="リワード（68ライセンス）" icon="mdi-gift-open-outline" color="error" :headers="rewardHeaders"
                :items="rewardItems" :items-per-page-options="[5, 10, 25]" dense right-action-text="リワードサマリー"
                min-width="600px" max-width="1400px"/>

            <div class="my-4" />

            <SectionTable title="マーケティングログ" icon="mdi-book-open-page-variant-outline" color="success"
                :headers="logHeaders" :items="logItems" :items-per-page-options="[5, 10, 25]" dense min-width="600px" max-width="1400px"/>

            <div class="my-4" />


            <v-row>
                <v-col cols="12" md="6"  min-width="600px" max-width="1400px">
                    <SectionTable title="未決済注文" icon="mdi-account-cash-outline" color="info" :headers="ordersHeaders"
                        :items="ordersItems" :items-per-page-options="[5, 10]" dense/>
                </v-col>
                <v-col cols="12" md="6"  min-width="600px" max-width="1400px">
                    <SectionTable title="ワーカー情報" icon="mdi-clipboard-text-clock-outline" color="lime-darken-1"
                        :headers="workerHeaders" :items="workerItems" :items-per-page-options="[5, 10, 25]" dense />
                </v-col>
            </v-row>
        </v-app>
    </v-container>
</template>

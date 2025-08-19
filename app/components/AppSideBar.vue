<!-- components/AppSideBar.vue -->
<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

type NavChild = {
    title: string
    to?: string
    icon?: string
    badge?: number | string
    color?: string
}

type NavGroup = {
    title: string
    icon: string
    to?: string
    badge?: number | string
    color?: string
    children?: NavChild[]
}

const ui = useUiStore()

const nav: NavGroup[] = [
  { title: 'Top', icon: 'mdi-apps', to: '/overview/' },

  {
    title: 'システム',
    icon: 'mdi-cog-outline',
    children: [
      { title: 'バージョン管理', icon: 'mdi-source-branch', to: '/version/' },
      { title: 'SIM状況', icon: 'mdi-sim', to: '/system/sim' },
      { title: 'お知らせ登録', icon: 'mdi-bullhorn-outline', to: '/system/notice' },
      { title: '請求管理', icon: 'mdi-file-document-outline', to: '/system/billing' },
      { title: 'FAQ登録', icon: 'mdi-help-circle-outline', to: '/system/faq' },
    ],
  },

  // The rest are top-level sections shown in the menu
  { title: '入金申込', icon: 'mdi-cash-plus', to: '/finance/deposit', badge: 2, color: 'success' },
  { title: '顧客', icon: 'mdi-account-group-outline', to: '/customers' },
  { title: 'セールス', icon: 'mdi-sale', to: '/sales' },
  { title: 'トレーディング', icon: 'mdi-chart-candlestick', to: '/trading' },
  { title: 'マイニングホスト', icon: 'mdi-pickaxe', to: '/mining/hosts' },
  { title: '代理店', icon: 'mdi-handshake-outline', to: '/agents' },
  { title: '生産', icon: 'mdi-cube-outline', to: '/production', badge: 737, color: 'error' },
  { title: 'ワーカー', icon: 'mdi-account-hard-hat', to: '/workers', badge: 2, color: 'error' },
  { title: 'セキュリティ', icon: 'mdi-shield-outline', to: '/security' },
  { title: 'ショップ', icon: 'mdi-store-outline', to: '/shop' },
  { title: 'コイン', icon: 'mdi-coin-outline', to: '/coins' },
  { title: 'リワード', icon: 'mdi-trophy-outline', to: '/rewards' },
  { title: '注文', icon: 'mdi-cart-outline', to: '/orders', badge: 1, color: 'error' },
  { title: 'エアドロップ', icon: 'mdi-parachute-outline', to: '/airdrop' },
  { title: '管理者', icon: 'mdi-account-cog-outline', to: '/admin' },

  {
    title: 'お問い合わせ',
    icon: 'mdi-email-outline',
    children: [
      { title: '受信箱', icon: 'mdi-inbox-arrow-down-outline', to: '/inbox', badge: 123073, color: 'error' },
    ],
  },

  { title: 'ウォレット', icon: 'mdi-wallet-outline', to: '/wallet' },
];

</script>

<template>
    <v-navigation-drawer app class="app-sidebar" v-model="ui.drawer" :rail="ui.rail" expand-on-hover :permanent="true"
        elevation="1">
        <v-list nav density="compact" class="py-2" color="orange">
            <template v-for="(item, i) in nav" :key="i">
                <template v-if="item.children?.length">
                    <v-list-group :value="item.title">
                        <template #activator="{ props }">
                            <v-hover v-slot="{ isHovering, props: hoverProps }">
                                <v-list-item v-bind="{ ...props, ...hoverProps }" :class="[{ 'text-warning': isHovering }]"
                                    v-ripple="{ class: 'text-warning' }">
                                    <template #prepend><v-icon :icon="item.icon" size="20" /></template>
                                    <v-list-item-title>{{ item.title }}</v-list-item-title>
                                    <template #append v-if="item.badge">
                                        <v-badge :content="item.badge" :color="item.color || 'primary'" inline />
                                    </template>
                                </v-list-item>
                            </v-hover>
                        </template>

                        <v-hover v-for="(c, j) in item.children" :key="j" v-slot="{ isHovering, props: hoverProps }">
                            <v-list-item v-bind="hoverProps" :to="c.to" slim :class="[{ 'text-warning': isHovering }]">
                                <template #prepend><v-icon :icon="c.icon || 'mdi-circle-small'" size="18" /></template>
                                <v-list-item-title>{{ c.title }}</v-list-item-title>
                                <template #append v-if="c.badge">
                                    <v-badge :content="c.badge" :color="c.color || 'primary'" inline />
                                </template>
                            </v-list-item>
                        </v-hover>
                    </v-list-group>
                </template>
                <template v-else>
                    <v-hover v-slot="{ isHovering, props: hoverProps }">
                        <v-list-item :to="item.to" v-bind="hoverProps" :class="[{ 'text-warning': isHovering }]">
                            <template #prepend>
                                <v-icon :icon="item.icon" size="20" />
                            </template>
                            <v-list-item-title>{{ item.title }}</v-list-item-title>
                            <template #append v-if="item.badge">
                                <v-badge :content="item.badge" :color="item.color || 'primary'" inline />
                            </template>
                        </v-list-item>
                    </v-hover>
                </template>
            </template>
        </v-list>


        <template #append>
            <div class="px-2 pb-2 d-flex ga-2">
                <v-btn icon variant="text" :title="ui.rail ? 'Expand' : 'Collapse'" @click="ui.toggleRail()">
                    <v-icon>{{ ui.rail ? 'mdi-arrow-expand-right' : 'mdi-arrow-collapse-left' }}</v-icon>
                </v-btn>
            </div>
        </template>
    </v-navigation-drawer>
</template>

<style scoped>
.v-list-item {
    min-height: 36px;
}
</style>

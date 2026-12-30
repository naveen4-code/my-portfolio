<template><Admin v-if="admin" /><Portfolio v-else /></template>
<script setup>
import { ref, defineAsyncComponent } from 'vue'
import Portfolio from './components/Portfolio.vue'
const Admin = defineAsyncComponent(() => import('./components/Admin.vue'))
const admin = ref(location.hash === '#admin')
addEventListener('hashchange', () => (admin.value = location.hash === '#admin'))
</script>

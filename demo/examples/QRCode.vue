<script setup lang="ts">
import { QRCode as AtQRCode } from 'atelier-ui-vue/qrcode';
</script>

<template>
  <AtQRCode value="https://example.com/atelier" :size="128" />
</template>

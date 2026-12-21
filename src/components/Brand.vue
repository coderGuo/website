<script setup>
import { site } from '../site'
</script>
<template>
  <a href="#top" class="brand" :aria-label="site.name">
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <path v-for="r in [0,120,240]" :key="r" :transform="'rotate('+r+' 24 24)'" d="M22 22C16 17 20 9 31 1C26 8 30 15 27 19C26 21 24 22 22 22Z"/>
      <circle cx="24" cy="24" r="1.7"/>
    </svg>
    <span>{{ site.name }}<small>{{ site.nameEn }}</small></span>
  </a>
</template>

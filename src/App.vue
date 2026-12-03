<template>
  <div class="relative min-h-screen bg-[#070b09] text-white overflow-x-clip">
    <BackgroundBlobs />
    <div clas="relative z-10">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import BackgroundBlobs from "./components/BackgroundBlobs.vue";
</script>

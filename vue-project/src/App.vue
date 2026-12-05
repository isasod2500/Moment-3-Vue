<script setup lang="ts">

import { RouterView } from "vue-router"
import Navigation from "./components/Navigation.vue";
import Footer from "./components/Footer.vue";




</script>

<template>
 <Navigation />
  <div class="relative min-h-screen">
    <picture class="fixed inset-0 -z-10">
      <source srcset="./assets/imgs/SevenWondersOfTheWorld.webp">
      <img src="./assets/imgs/SevenWondersOfTheWorld.png" class="h-full w-full object-contain" alt="">
    </picture>
    <RouterView />
  </div>
  <Footer />
</template>



<style scoped></style>

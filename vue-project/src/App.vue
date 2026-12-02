<script setup lang="ts">

import { RouterLink, RouterView } from "vue-router"


async function getWonders() {
    try {
        const res = await fetch(`wonders/api`)

    } catch(err) {
      throw new Error(`Could not load database ${err}`)
    }
}

</script>

<template>
  <div class="relative min-h-screen">
    <picture class="fixed inset-0 -z-10">
      <source srcset="./assets/imgs/SevenWondersOfTheWorld.webp">
      <img src="./assets/imgs/SevenWondersOfTheWorld.png"
         class="h-full w-full object-contain"
         alt="">
    </picture>


    <RouterView />
  </div>
</template>



<style scoped>

</style>

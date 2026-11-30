<script setup lang="ts">

import { RouterLink, RouterView } from "vue-router"

</script>

<template>
  <picture>
    <source srcset="./assets/imgs/SevenWondersOfTheWorld.webp">
    <img src="./assets/imgs/SevenWondersOfTheWorld.png">
  </picture>
  <main>

    <RouterView />
  </main>

</template>



<style scoped>




h1 {
  color: red;
}

.header {
  background-color: darkgreen;
}

.active {
  background-color: lightgreen;
}

.error {
  border: 2px solid red;
}

picture {
  position: absolute;
  z-index: -1;
  margin: 1rem;
}
</style>

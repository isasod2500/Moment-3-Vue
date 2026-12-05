<script setup lang="ts">

import { computed } from 'vue';

import { postsStore } from '@/stores/posts';

const favouritePosts = computed(() => {
    return postsStore.posts.filter(post => post.favourite)
})

</script>

<template>


    <article v-for="post in favouritePosts" :key="post.id">
        <h2> {{ post.title }}</h2>
        <p> {{ post.text }}</p>
    </article>
</template>
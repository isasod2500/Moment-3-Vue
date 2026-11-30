<script setup lang="ts">

import { postsStore } from '@/stores/posts';

</script>
<template>
    <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/favourites">Favourites</RouterLink>
        <RouterLink to="/posts">Posts</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
    </nav>
    <div class="about">
        <h1 class="text-3xl font-bold underline" >All posts</h1>

        <article v-for="post in postsStore.posts" :key="post.id">

            <h2 class="text-3xl font-bold underline"> {{ post.title }}</h2>

            <p> {{ post.text }}</p>

            <p>
                Favourite: {{ post.favourite ? "Yes" : "No" }}
            </p>

            <button @click="postsStore.toggleFavourite(post.id)">
                {{ post.favourite ? "Remove favourite" : "Favourite" }}</button>

        </article>
    </div>
</template>
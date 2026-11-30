<script setup lang="ts">
import { ref } from "vue"
import { postsStore } from "@/stores/posts";

const title = ref("")
const text = ref("")

function createPost() {
    postsStore.addPost(title.value, text.value)

    title.value = ""
    text.value = ""
}
</script>

<template>
    <main>
        <section class="min-h-screen bg-background p-6 opacity-60">
            <div class="bg-primary text-white">
                <nav>
                    <RouterLink to="/">Home</RouterLink>
                    <RouterLink to="/favourites">Favourites</RouterLink>
                    <RouterLink to="/posts">Posts</RouterLink>
                    <RouterLink to="/contact">Contact</RouterLink>
                </nav>
                <h1 text-3xl font-bold underline>Welcome to homepage</h1>

                <form @submit.prevent="createPost">
                    <input v-model="title" placeholder="Header" />

                    <textarea v-model="text" placeholder="Write your post" />

                    <button type="submit">
                        Publish
                    </button>

                </form>

                <p>Number of posts: {{ postsStore.posts.length }}</p>
            </div>
        </section>
    </main>
</template>
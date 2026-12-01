<script setup lang="ts">
import { ref, onMounted } from "vue"
import { postsStore } from "@/stores/posts";
import { getWonders } from "@/services/wonders";
import WonderItem from "@/components/WonderItem.vue";
import WonderForm from "@/components/WonderForm.vue";

const title = ref("")
const text = ref("")


onMounted(async () => {
    try {
        wonders.value = await getWonders()

    } catch (err) {
        error.value = "Could not load wonders"
        console.error(err)
    } finally {
        loading.value = false
    }
})
function createPost() {
    postsStore.addPost(title.value, text.value)

    title.value = ""
    text.value = ""
}

interface Wonder {
    _id: string,
    name: string,
    country: string,
    year: number,
    era: string,
    survived: boolean
}

const wonders = ref([]);
const loading = ref(true)
const error = ref<string | null>(null)



</script>

<template>
    <main class="mx-auto mt-10 w-3/4 max-w-5xl rounded-xl bg-background/90 p-10">

        <h1 class="mb-8 text-3xl font-bold text-primary">
            Wonders of the World
        </h1>

        <WonderForm />

        <p v-if="loading" class="py-6 text-center">
            Loading wonders...
        </p>

        <p v-else-if="error" class="py-6 text-center text-red-600">
            {{ error }}
        </p>

        <section v-else class="mt-8 space-y-4">

            <WonderItem v-for="wonder in wonders" :key="wonder._id" :wonder="wonder" />

        </section>

    </main>
</template>
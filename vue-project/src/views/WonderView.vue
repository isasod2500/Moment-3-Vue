<script setup lang="ts">

import { useRoute } from 'vue-router';
import { ref, onMounted } from 'vue';
import { getWonderById } from '@/services/wonders';

interface Wonder {
    _id: string;
    name: string;
    country: string;
    year: number;
    era: string;
    survived: boolean;
    image: string;
}
const route = useRoute()

const wonder = ref<Wonder | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
    try {
        const id = String(route.params.id);
        wonder.value = await getWonderById(id);
    } catch (err) {
        console.error(err);
        error.value = "Could not load wonder"
    } finally {
        loading.value = false;
    }
});
</script>
<template>
    <main class="mx-auto mt-10 w-3/4 max-w-5xl rounded-xl bg-background/90 p-10">

        <RouterLink to="/" class="text-blue-700 hover:underline">
            ← Back to all wonders
        </RouterLink>

        <p v-if="loading" class="mt-6">
            Loading wonder...
        </p>

        <p v-else-if="error" class="mt-6 text-red-600">
            {{ error }}
        </p>

        <article v-else-if="wonder" class="mt-6 rounded-lg bg-white/70 p-6 shadow-sm">

            <img :src="wonder.image" :alt="wonder.name" class="mb-4 h-100 w-full rounded-lg object-cover" />
            <h1 class="mb-4 text-3xl font-bold text-primary">
                {{ wonder.name }}
            </h1>

            <p>Country: {{ wonder.country }}</p>

            <p>Year: {{ wonder.year }} {{ wonder.era }}</p>

            <p class="mt-2 font-medium">
                <span v-if="wonder.survived" class="text-green-700">
                    Still standing
                </span>

                <span v-else class="text-red-700">
                    No longer standing
                </span>
            </p>

        </article>

    </main>
</template>
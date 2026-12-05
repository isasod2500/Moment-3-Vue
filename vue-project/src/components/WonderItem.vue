<script setup lang="ts">

import { RouterLink } from 'vue-router';

interface Wonder {
    _id: string,
    name: string,
    country: string,
    year: number,
    era: string,
    survived: boolean;
    image: string;
}

defineProps<{
    wonder: Wonder
}>()


</script>

<template>
    <article class="rounded-lg bg-white/70 p-6 shadow-sm">
        <h2 class="mb-2 text-xl font-bold text-primary">
            {{ wonder.name }}
        </h2>

        <p class="text-gray-700">
            Country: {{ wonder.country }}
        </p>

        <p class="text-gray-700">
            Year: {{ wonder.year }} {{ wonder.era }}
        </p>

        <p class="mt-2 text-sm font-medium">
            <span v-if="wonder.survived" class="text-green-700">
                Still standing
            </span>
            <span v-else class="text-red-700">
                No longer standing
            </span>
        </p>

    <RouterLink :to="`/wonder/${wonder._id}`" class="text-blue-700">View wonder
    </RouterLink>
    </article>
</template>


<style scoped></style>
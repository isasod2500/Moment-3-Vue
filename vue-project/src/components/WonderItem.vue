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

const emit = defineEmits<{
    delete: [id: string]
}>();

</script>

<template>
    <article class="relative rounded-lg bg-white/70 p-6 shadow-sm">
        <h2 class="mb-2 text-xl font-bold text-primary">
            {{ wonder.name }}
        </h2>
        <img :src="wonder.image" :alt="wonder.name" class="mb-4 h-100 w-full rounded-lg object-cover" />

        <p class="text-gray-700">
            Land: {{ wonder.country }}
        </p>

        <p class="text-gray-700">
            År: {{ wonder.year }} {{ wonder.era }}
        </p>

        <p class="mt-2 text-sm font-medium">
            <span v-if="wonder.survived" class="text-green-700">
                Finns kvar
            </span>
            <span v-else class="text-red-700">
                Finns ej kvar
            </span>
        </p>

        <RouterLink :to="`/wonder/${wonder._id}`" class="text-blue-700 underline">Visa underverk
        </RouterLink>

        <button type="button" @click="emit('delete', wonder._id)"
            class="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-white hover:bg-red-700"
            :aria-label="`Delete ${wonder.name}`">
            &times;
        </button>
    </article>
</template>


<style scoped></style>
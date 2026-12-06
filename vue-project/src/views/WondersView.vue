<script setup lang="ts">
import { ref, onMounted } from "vue"
import { getWonders, createWonder, deleteWonder } from "@/services/wonders";
import WonderItem from "@/components/WonderItem.vue";
import WonderForm from "@/components/WonderForm.vue";

interface NewWonder {
    name: string,
    country: string,
    year: number,
    era: string,
    survived: boolean,
    image: string,
}

interface Wonder extends NewWonder {
    _id: string
}

const wonders = ref<Wonder[]>([]);
const loading = ref(true)
const error = ref<string | null>(null)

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

async function runCreateWonder(wonder: NewWonder) {
    try {
        const newWonder = await createWonder(wonder);

        wonders.value.push(newWonder);


    } catch (err) {
        console.error("Could not create wonder:", err);
        error.value = "Could not create wonder";
    }
}

async function runDeleteWonder(id: string) {
    const confirmed = window.confirm(`Vill du verkligen ta bort detta underverk?`)

    if (!confirmed) return

    try {
        await deleteWonder(id)

        wonders.value = wonders.value.filter( wonder => wonder._id !== id)


    } catch(err) {
        console.error("Could not delete wonder:", err)
        error.value = "Could not delete wonder"
    }
}



</script>

<template>
    <main class="mx-auto mt-10 mb-10 w-3/4 max-w-2xl place-self-center rounded-xl bg-background/90 p-10">

        <h1 class="mb-8 text-3xl font-bold text-primary">
            Världens underverk
        </h1>

        <WonderForm @submit="runCreateWonder" />

        <p v-if="loading" class="py-6 text-center">
            Loading wonders...
        </p>

        <p v-else-if="error" class="py-6 text-center text-red-600">
            {{ error }}
        </p>


        <section v-else class="mt-8 space-y-4">

            <WonderItem v-for="wonder in wonders" :key="wonder._id" :wonder="wonder" @delete="runDeleteWonder" />

        </section>

    </main>
</template>
<script setup lang="ts">
import { ref } from "vue"

interface NewWonder {
    name: string,
    country: string,
    year: number,
    era: string,
    survived: boolean;
    image: string;
}

const emit = defineEmits<{
    submit: [wonder: NewWonder]
}>()

const name = ref("")
const country = ref("")
const year = ref<number | null>(null)
const era = ref("BC")
const survived = ref(false)
const image = ref("")

const errors = ref<string[]>([])

function submitForm() {

    errors.value.length = 0;
    if (!name.value.trim()) {
        errors.value.push(`Wonder name cannot be empty`)
    }
    else if (name.value.trim().length < 3) {
        errors.value.push(`Name must be longer than 3 characters`)
    }

    if (!country.value.trim()) {
        errors.value.push(`Country is required`)
    } else if (country.value.trim().length < 3) {
        errors.value.push(`Please enter full name of country`)
    }

    if (year.value === null) {
        errors.value.push(`Year is required.`)
    }

    if (errors.value.length > 0) {
        return
    }




    emit("submit", {
        name: name.value,
        country: country.value,
        year: year.value!,
        era: era.value,
        survived: survived.value,
        image: image.value
    })

    name.value = "";
    country.value = "";
    year.value = null;
    era.value = "BC";
    survived.value = false;
    image.value = "";
}

</script>

<template>
    <form @submit.prevent="submitForm" class="flex flex-col gap-4 rounded-xl border border-primary/30 bg-white/50 p-6">
        <h2 class="text-xl font-bold text-primary">
            Add your own wonder!
        </h2>

        <div class="flex flex-col gap-1">
            <label for="name" class="font-semibold">Wonder name</label>
            <input id="name" v-model="name"
                class="rounded-md border border-gray-300 p-3 focus:border-primary focus:outline-none">
        </div>

        <div class="flex flex-col gap-1">
            <label for="country" class="font-semibold">Country</label>
            <input id="country" v-model="country" 
                class="rounded-md border border-gray-300 p-3 focus:border-primary focus:outline-none">
        </div>

        <div class="flex flex-col gap-1">
            <label for="year" class="font-semibold">Year</label>
            <input id="year" v-model.number="year" type="number" 
                class="rounded-md border border-gray-300 p-3 focus:border-primary focus:outline-none">
        </div>

        <div class="flex flex-col gap-1">
            <label for="era" class="font-semibold">Era</label>
            <select id="era" v-model="era" class="rounded-md border border-gray-300 p-3">
                <option value="BC">BC</option>
                <option value="AD">AD</option>
            </select>
        </div>

        <label class="flex items-center gap-2">
            <input v-model="survived" type="checkbox" class="h-4 w-4 accent-primary">
            <span class="font-semibold">Survived</span>
        </label>

        <ul v-if="errors.length > 0" class="mt-4 list-disc rounded-lg bg-red-50 p-4 pl-8 text-red-700">

            <li v-for="(error, index) in errors" :key="index">
                {{ error }}
            </li>

        </ul>

        <button type="submit"
            class="rounded-md bg-primary px-5 py-3 font-semibold text-white transition hover:brightness-90 hover:cursor-pointer">
            Add wonder
        </button>
    </form>
</template>
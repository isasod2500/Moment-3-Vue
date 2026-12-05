<template>
    <nav class="w-full flex p-5 flex-row justify-around bg-background/90 text-2xl max-w-3xl place-self-center">
        <RouterLink to="/" class="hover:underline" active-class="text-blue-500 underline">Hem</RouterLink>
        <RouterLink to="/wonders" class="hover:underline" active-class="text-blue-500 underline">Underverk</RouterLink>
        <RouterLink to="/about" class="hover:underline" active-class="text-blue-500 underline">Om</RouterLink>
    </nav>
</template>
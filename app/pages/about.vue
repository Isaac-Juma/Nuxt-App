<script setup>
    const store = useUserStore()
</script>

<template>
    <h1>About Page</h1>
    <p>Name: {{ store.user }}</p>

    <!-- NuxtImg from the public directory -->
    <NuxtImg
        src="../public/man.jpg"
        alt="Discover Nuxt"
        width="300"
        height="200"
    />
</template>

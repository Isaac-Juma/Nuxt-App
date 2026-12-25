<script setup>
    const store = useUserStore()
</script>

<template>
    <h1>Contact Page</h1>
    <p>Name:{{ store.user }}</p>
</template>

<script setup>
const router = useRouter();


</script>

<template>
    <span @click="router.back()">Go back</span>
    <div class="bg-blue-900 font-bold text-white">
        <main class="flex flex-col justify-center">
            <slot/>
        </main>
    </div>
</template>
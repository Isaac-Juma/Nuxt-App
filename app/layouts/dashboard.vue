<script setup>
const router = useRouter();


</script>

<template>
    <span @click="router.back()">Go back</span>
    <div class="bg-blue-400 font-bold text-black py-8 px-4 border-8 border-black">
        <main class="flex flex-col justify-center">
            <slot/>
        </main>
    </div>
</template>
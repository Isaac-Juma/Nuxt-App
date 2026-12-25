<script setup>
  /**
   * 
  */
 definePageMeta({layout:"profile"});
  const router = useRouter();
</script>

<template>
  <div class="flex flex-col ">
    <button type="submit" @click="router.back()">
      <span>Go-Back</span>
    </button>
    <span class="flex justify-center rounded-xl m-2 p-2 font-bold">Dashboard</span>
    <!-- User Dashboard
    <UserDashboard/> -->
  </div>
</template>
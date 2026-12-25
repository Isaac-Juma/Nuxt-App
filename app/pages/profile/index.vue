<script setup>
  /**
   * 
  */
 definePageMeta({layout:"dashboard"})
  const router = useRouter();
  // const isLoggedIn = false;
  // if (!isLoggedIn) {
  //   await navigateTo('/profile')
  // }
</script>

<template>
  <div class="flex flex-col ">
    <button type="submit" @click="router.back()">
      <span>Go-Back</span>
    </button>
    <span class="flex justify-center rounded-xl m-2 p-2 font-bold">Dashboard</span>
    <!--User Dashboard-->
    <UserDashboard />
  </div>
</template>
<script setup lang="ts">
import DailyGoal from '~/components/goals/DailyGoal.vue';
import RewardGifts from '~/components/goals/rewardGifts.vue';
definePageMeta({layout:"dashboard"})
</script>

<script setup lang="ts">

</script>

<script setup>

</script>

<template>
    <div class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 bg-green-400">
        <h5>Level-Up System</h5>
        <CreateGoal/>
        <DailyGoal/>
        <RewardGifts/>
    </div>
</template>
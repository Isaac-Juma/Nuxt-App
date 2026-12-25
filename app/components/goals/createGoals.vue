<script setup lang="ts">
/**
* The goal type-object data that the system expects
 */
import { useDailyGoals } from '~/composables/goals/DailyGoals';
import type { DailyGoal } from '~~/types/goal';

const { addGoal } = useDailyGoals();
const newGoal =ref<DailyGoal>({
  title:"",
  description:"",
  isCompleted:false,
  startDate:"",
  deadlineDate:"",
  point:0
});

const goalHandler = () => {
  // 1. Save the goal to our goalsList
  console.log('Plain Data:', JSON.parse(JSON.stringify(newGoal.value)))
  console.log('Data', newGoal.value)
  addGoal({...newGoal.value})

  // 2. Clear the form fro next use
  newGoal.value = {
    title: '',
    description: '',
    isCompleted: false,
    startDate:'',
    deadlineDate:'',
    point:0
  }
}

</script>

<!--My GoalForm-->
<template>
  <span>Create Your Goal</span>
</template>

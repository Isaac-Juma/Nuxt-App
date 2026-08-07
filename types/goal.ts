/**
 * This file contains the types for the GoalHandler class
 */

// DailyGoal ...
export interface DailyGoal {
  id: number
  title: string
  description: string
  isCompleted: boolean
  startDate: string
  deadlineDate: string
  point: number
}

/**
 * TextArea
 */
export interface Journal {
  id: string
  date: string
  title: string
  desc: string
  journal: boolean
}

/**
 * UserRewards upon achieving their Goals
*/
export interface Reward {
  id: string
  title: string
  describe: string
  achieved: boolean
}

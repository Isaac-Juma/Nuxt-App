/**
 * This file contains the methods to manage and save the create Goal Class
 */
export class SaveGoal {
    /**
     * This method saves the goal to the database
     */
    public async saveGoal(goal: DailyGoal): Promise<string> {
        /**
         * This will check if the goal is valid. If the goal is not valid, it will throw an error
         * also check if the goal has a title and description. If the goal does not have a title or description, it will throw an error
         */
        if(!goal || !goal.title || !goal.description) {
            throw new Error("Goal is not valid. Please create a goal before saving.")
        }

        /**
         * This will save the goal to the database using the goalsController
         * The goal that is saved will be the goal that is passed in as a parameter
         * 
         * The goal that is passed in as a parameter will be the goal that is created in the CreateGoal class
         */
        await goalsController.createGoals(goal)

        /**
         * This will save the goal and return a success message
         */
        return `Goal ${goal.title} has been saved successfully.`
    }
};
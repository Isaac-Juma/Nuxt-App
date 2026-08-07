/**
 * This class handles all Goals operations
 */
import type { DailyGoal } from "~~/types/goal";

export class Goal {
    private readonly id: number
    private title: string
    private desc : string
    private isComplete: boolean
    private startDate: string
    private deadlineDate: string
    private point: number

    /**Contructor */
    constructor(private goal : DailyGoal) 
    {
        this.id = goal.id
        this.title = goal.title
        this.desc = goal.description
        this.isComplete = goal.isCompleted
        this.startDate = goal.startDate
        this.deadlineDate = goal.deadlineDate
        this.point = goal.point

    }

    /**
     * set the goalTitle
     */
    set validTitle(goalTitle: string) {
        if(goalTitle.length <= 3 || goalTitle.trim())
        {
            throw new Error('Invalid Goal Title')
        }
        this.title = goalTitle
    }

    /**
     * Get the Goal Title
     */
    get goalTitle(): string {
        return this.goalTitle
    }

    /**
     * Check if the date is overdue
     */
    public isOverdue() : boolean {
        // if() {

        // }
        return true 
    }
};
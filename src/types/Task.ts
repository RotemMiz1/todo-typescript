
export interface Task {
    id: number;
    text: string;
    description?: string;
    completed: boolean;
    createdAt: number;
}


export type FilterType = "all" | "completed" | "pending";
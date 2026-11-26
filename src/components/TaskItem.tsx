import type { Task } from "../types/Task";


interface TaskItemProps {
    task: Task;
    toggleTask: (id: number) => void;
    deleteTask: (id: number) => void;
}
/**
 * מציגה משימה בודדת ומאפשרת לשנות את מצבה או למחוק אותה.
 * @param props נתוני המשימה ופונקציות לניהולה
 */

function TaskItem({ task, toggleTask, deleteTask }: TaskItemProps) {
    return (
        <div className={`task-item ${task.completed ? "completed" : ""}`}>

            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
            />

            <div className="task-details">
                <span className={`task-text ${task.completed ? "completed" : ""}`}>
                    {task.text}
                </span>

                {task.description && (
                    <p className="task-description">
                        {task.description}
                    </p>
                )}
            </div>

            <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
            >
                🗑️
            </button>

        </div>
    );
}

export default TaskItem;
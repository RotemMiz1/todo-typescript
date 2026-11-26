import type { Task } from "../types/Task";
import TaskItem from "./TaskItem";

interface TaskListProps {
    tasks: Task[];
    toggleTask: (id: number) => void;
    deleteTask: (id: number) => void;
}
    /**
 * מציגה את רשימת המשימות באמצעות מעבר על מערך המשימות.
 * כאשר הרשימה ריקה מוצגת הודעה מתאימה.
 * @param props מערך המשימות ופונקציות לניהולן
 */

function TaskList({ tasks, toggleTask, deleteTask }: TaskListProps) {
    return (
        <div className="tasks-container">
            {tasks.length === 0 ? (
                <div className="empty-state">
                    <p>No tasks to display.</p>
                </div>
            ) : (
                tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        toggleTask={toggleTask}
                        deleteTask={deleteTask}
                    />
                ))
            )}
        </div>
    );
}

export default TaskList;
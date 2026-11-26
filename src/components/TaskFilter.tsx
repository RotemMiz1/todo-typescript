import type { FilterType } from "../types/Task";

interface TaskFilterProps {
    filter: FilterType;
    setFilter: (filter: FilterType) => void;
}

/**
 * מציגה כפתורי סינון לפי מצב השלמת המשימות.
 * @param props מצב הסינון הנוכחי ופונקציה לעדכונו
 */

function TaskFilter({ filter, setFilter }: TaskFilterProps) {
    return (
        <div className="task-filters">
            <button
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
            >
                All
            </button>

            <button
                className={filter === "completed" ? "active" : ""}
                onClick={() => setFilter("completed")}
            >
                Completed
            </button>

            <button
                className={filter === "pending" ? "active" : ""}
                onClick={() => setFilter("pending")}
            >
                Pending
            </button>
        </div>
    );
}

export default TaskFilter;
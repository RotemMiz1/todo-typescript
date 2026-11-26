import { useState } from "react";
import type { SubmitEvent } from "react";



interface TaskFormProps {
    addTask: (text: string, description: string) => void;
}

    /**
 * מציגה טופס להוספת משימה חדשה הכוללת שם ותיאור.
 * @param props מאפייני הקומפוננטה
 */
function TaskForm({ addTask }: TaskFormProps) {
    const [text, setText] = useState<string>("");
    const [description, setDescription] = useState<string>("");
/**
 * מטפלת בשליחת הטופס, בודקת את תקינות הקלט,
 * מוסיפה משימה חדשה ומאפסת את השדות.
 * @param e אירוע שליחת הטופס
 */
    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!text.trim()) return;

        addTask(text.trim(), description.trim());

        setText("");
        setDescription("");
    }

    return (
        <form className="add-task" onSubmit={handleSubmit}>
            <input
                type="text"
                className="task-input"
                placeholder="Add new task"
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
            />

            <textarea
                className="task-input"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button className="add-btn" type="submit">
                Add Task
            </button>
        </form>
    );
}

export default TaskForm;
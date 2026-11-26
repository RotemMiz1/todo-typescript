
import { useState, useEffect } from "react";
import type { Task, FilterType } from "./types/Task";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskFilter from "./components/TaskFilter";
import QuoteBox from "./components/QuoteBox";
import "./App.css";

/**
 * הקומפוננטה הראשית לניהול המשימות ומצב האפליקציה
 */
function App() {
    const [tasks, setTasks] = useState<Task[]>(() => {
        try {
            const savedTasks = localStorage.getItem("tasks");
            return savedTasks ? JSON.parse(savedTasks) : [];
        } catch {
            return [];
        }
    });

    const [filter, setFilter] = useState<FilterType>("all");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    /**
 * יוצרת משימה חדשה ומוסיפה אותה לרשימת המשימות.
 * @param text שם המשימה
 * @param description תיאור המשימה
 */
    function addTask(text: string, description: string): void {
        const newTask: Task = {
            id: Date.now(),
            text: text,
            description: description,
            completed: false,
            createdAt: Date.now()
        };

        setTasks((prevTasks) => [newTask, ...prevTasks]);
    }

    /**
 * משנה את סטטוס ההשלמה של המשימה.
 * @param id מזהה המשימה
 */
    function toggleTask(id: number): void {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    /**
 * מוחקת משימה מרשימת המשימות.
 * @param id מזהה המשימה למחיקה
 */
    function deleteTask(id: number): void {
        setTasks((prevTasks) =>
            prevTasks.filter((task) => task.id !== id)
        );
    }

    const filteredTasks = tasks.filter((task) => {
        if (filter === "completed") {
            return task.completed;
        }

        if (filter === "pending") {
            return !task.completed;
        }

        return true;
    });

    return (
        <div className="container">
            <div className="header">
                <h1>Todo List 🌸</h1>
                <p>Manage my tasks.</p>
            </div>

            <QuoteBox />

            <TaskForm addTask={addTask} />

            <TaskFilter
                filter={filter}
                setFilter={setFilter}
            />

            <TaskList
                tasks={filteredTasks}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
            />
        </div>
    );
}

export default App;
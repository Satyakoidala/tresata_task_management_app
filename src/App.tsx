import React, { useState, useEffect, useRef } from "react";
import "./styles/app.css";
import { Task } from "./types/task";
import { TaskFormModalProps } from "./types/taskForm";
import TaskForm from "./components/TaskForm";
import GroupedTaskList from "./components/TaskList";
import { generateId, formatDateUtil } from "./utils";

/**
 * Main Application Component
 *
 * Manages:
 * - Task state and persistence to localStorage
 * - Modal visibility for task creation/editing
 * - Search query filtering
 * - Callbacks for task operations (add, edit, delete)
 */
const App: React.FC = () => {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [showModal, setShowModal] = useState(false);
	const [searchQuery, setSearchQuery] = useState("");
	const addNewTask = useRef(false);
	const currTask = useRef<Task | null>(null);

	// Load tasks from localStorage on component mount
	useEffect(() => {
		const storedTasks = localStorage.getItem("tasks");
		if (storedTasks) {
			try {
				setTasks(JSON.parse(storedTasks));
			} catch (error) {
				console.error("Failed to load tasks from localStorage", error);
			}
		}
	}, []);

	// Persist tasks to localStorage whenever they change
	useEffect(() => {
		localStorage.setItem("tasks", JSON.stringify(tasks));
	}, [tasks]);

	const handleAddTask = (newTask: Task): void => {
		setTasks([newTask, ...tasks]);
		addNewTask.current = false;
		setShowModal(false);
	};

	const handleDeleteTask = (id: string): void => {
		setTasks(tasks.filter((task) => task.id !== id));
	};

	const handleEditTask = (newTask: Task): void => {
		setTasks(
			tasks.map((task) => (task.id === newTask.id ? newTask : task))
		);
		currTask.current = null;
		setShowModal(false);
	};

	const taskFormProps: TaskFormModalProps = {
		enter: showModal,
		onAddTask: handleAddTask,
		onEditTask: handleEditTask,
		newTask: addNewTask.current,
		onCancel: () => {
			setShowModal(false);
			addNewTask.current = false;
			currTask.current = null;
		},
		task:
			addNewTask.current || !currTask.current
				? {
						id: generateId(),
						title: "",
						desc: "",
						status: "in-progress",
						createdAt: formatDateUtil(new Date()),
					}
				: currTask.current,
	};

	// Filter tasks based on search query (checks both title and description)
	const filteredTasks = tasks.filter((task) => {
		const searchLower = searchQuery.toLowerCase();
		return (
			task.title?.toLowerCase().includes(searchLower) ||
			task.desc?.toLowerCase().includes(searchLower)
		);
	});

	return (
		<div className="app">
			<header className="app-header">
				<h1>TO-DO APP</h1>
			</header>

			<main className="app-main">
				<div className="app-container">
					<TaskForm {...taskFormProps} />

					<button
						type="button"
						className="button button-circle add-task-btn"
						onClick={() => {
							setShowModal(true);
							addNewTask.current = true;
						}}
					>
						+
					</button>

					<div className="search-bar-container">
						<span className="search-bar-icon">
							{/* Search icon svg */}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<circle cx="11" cy="11" r="8"></circle>
								<path d="m21 21-4.35-4.35"></path>
							</svg>
						</span>
						<input
							type="text"
							name="search input"
							className="search-bar"
							placeholder="Search TO-DO"
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
						/>
					</div>

					<GroupedTaskList
						tasks={filteredTasks}
						onDelete={handleDeleteTask}
						onEdit={(task) => {
							setShowModal(true);
							currTask.current = task;
						}}
					/>
				</div>
			</main>
		</div>
	);
};

export default App;

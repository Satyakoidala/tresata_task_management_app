import React from "react";
import { Task } from "../types/task";
import { TASK_STATUS_LABELS } from "../utils/constants";
import "../styles/task-item.css";

/**
 * TaskItem Component
 *
 * Displays individual task information:
 * - Task title and description
 * - Task status with colored indicator
 * - Creation/modification date
 * - Edit and delete action buttons (shown on hover)
 */
interface TaskItemProps {
	task: Task;
	onDelete: (id: string) => void;
	onEdit: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onDelete, onEdit }) => {
	const taskStatus = TASK_STATUS_LABELS[task.status];

	return (
		<li className={`task-item task-${task.status}`}>
			<div className="task-logo">
				<span>{task.title?.charAt(0)}</span>
			</div>
			<div className="task-content">
				<div className="task-header-wrapper">
					<h3 className="task-title">{task.title}</h3>
					<div className="task-status">
						<span
							className={`circle-dot label-prefix-${taskStatus.color}`}
						/>
						<span>{taskStatus.label}</span>
					</div>
				</div>
				<p className="subheader">{task.desc}</p>
				<div className="task-date">
					{task.modifiedAt ?? task.createdAt}
				</div>
				<div className="task-actions">
					<button
						className="btn-edit"
						onClick={() => onEdit(task)}
						title="Edit task"
					>
						{/* Edit icon svg */}
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							fill="currentColor"
							className="bi bi-pencil"
							viewBox="0 0 16 16"
							style={{ transform: "scale(1.2)" }}
						>
							<path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />
						</svg>
					</button>
					<button
						className="btn-delete"
						onClick={() => onDelete(task.id)}
						title="Delete task"
					>
						{/* Delete icon svg */}
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							fill="currentColor"
							className="bi bi-trash"
							viewBox="0 0 16 16"
							style={{ transform: "scale(1.2)" }}
						>
							<path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
							<path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
						</svg>
					</button>
				</div>
			</div>
		</li>
	);
};

export default TaskItem;

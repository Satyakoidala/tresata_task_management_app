import React, { useState } from "react";
import { createPortal } from "react-dom";
import { TaskFormProps, TaskFormModalProps } from "../types/taskForm";
import { FilterType } from "../types/task";
import { Accordion } from "./common/accordion";
import { TASK_STATUS_LABELS } from "../utils/constants";
import { formatDateUtil } from "../utils";
import "../styles/task-form.css";

type TaskStatusObject = {
	label: string;
	color: string;
};

type TaskStatusLabel = {
	[key in FilterType]: TaskStatusObject;
};

/**
 * TaskForm Component
 *
 * Handles task creation and editing with:
 * - Title and description input fields
 * - Status selection via accordion (only shown when editing)
 * - Form submission with validation
 * - Cancel functionality
 */
const TaskForm: React.FC<TaskFormProps> = ({
	onAddTask,
	onEditTask,
	newTask = false,
	task,
	onCancel,
}) => {
	const [inputValue, setInputValue] = useState({
		title: task.title,
		desc: task.desc,
		status: task.status,
	});

	const [openStatusAcc, setOpenStatusAcc] = useState(false);

	const currTaskStatus = TASK_STATUS_LABELS[inputValue.status];

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		const cb = newTask ? onAddTask : onEditTask;

		cb({
			...task,
			...inputValue,
			modifiedAt: formatDateUtil(new Date()),
		});
	};

	const handleInput = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setInputValue({
			...inputValue,
			[e.target.name]: e.target.value,
		});
	};

	return (
		<form className="task-form" onSubmit={handleSubmit}>
			<input
				type="text"
				className="input-base"
				placeholder="Enter the title"
				value={inputValue.title}
				name="title"
				onChange={handleInput}
			/>
			<textarea
				className="input-base"
				placeholder="Enter the Description"
				value={inputValue.desc}
				name="desc"
				onChange={handleInput}
			/>
			{!newTask && (
				<Accordion
					title={
						<span>
							<span
								className={`circle-dot label-prefix-${currTaskStatus.color}`}
							/>
							<span>{currTaskStatus.label}</span>
						</span>
					}
					isOpen={openStatusAcc}
					onToggle={() => setOpenStatusAcc((p) => !p)}
				>
					{Object.keys(TASK_STATUS_LABELS).map((t) => {
						const taskStatus =
							TASK_STATUS_LABELS[t as keyof TaskStatusLabel];
						return (
							<button
								key={t}
								type="button"
								onClick={() => {
									setInputValue({
										...inputValue,
										status: t as keyof TaskStatusLabel,
									});
									setOpenStatusAcc((p) => !p);
								}}
								className={`task-status-button button-${taskStatus.color}`}
							>
								<span
									className={`circle-dot label-prefix-${taskStatus.color}`}
								/>
								<span>{taskStatus.label}</span>
							</button>
						);
					})}
				</Accordion>
			)}
			<button
				type="button"
				className="btn-base btn-secondary"
				onClick={onCancel}
			>
				Cancel
			</button>
			<button type="submit" className="btn-base btn-primary">
				{newTask ? "ADD" : "Update"}
			</button>
		</form>
	);
};

const TaskFormModalContent: React.FC<TaskFormProps> = (props) => {
	const { newTask, onCancel } = props;

	return (
		<div className="task-form-modal-content">
			<h3 className="task-form-modal-header">
				<button type="button" onClick={onCancel}>
					{/* back arrow svg */}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						fill="currentColor"
						className="bi bi-arrow-left"
						viewBox="0 0 16 16"
						style={{ transform: "scale(2)" }}
					>
						<path
							fillRule="evenodd"
							d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"
						/>
					</svg>
				</button>
				<span>{newTask ? "Add Task" : "Edit Task"}</span>
			</h3>
			<TaskForm {...props} />
		</div>
	);
};

const TaskFormModal: React.FC<TaskFormModalProps> = ({ enter, ...rest }) => {
	const modalRoot = document.getElementById("portal") as HTMLElement;

	if (!enter) return null;

	return createPortal(<TaskFormModalContent {...rest} />, modalRoot);
};

export default TaskFormModal;

import { Task } from "./task";

export interface TaskFormProps {
	onAddTask: (task: Task) => void;
	newTask?: boolean;
	onCancel: () => void;
	task: Task;
	onEditTask: (task: Task) => void;
}

export interface TaskFormModalProps extends TaskFormProps {
	enter?: boolean;
}

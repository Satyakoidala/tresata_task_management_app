import React from "react";
import { Task, FilterType } from "../types/task";
import { Accordion } from "./common/accordion";
import TaskItem from "./TaskItem";
import { GROUP_LABELS } from "../utils/constants";
import "../styles/task-list.css";

interface GroupedTaskListProps {
	tasks: Task[];
	onDelete: (id: string) => void;
	onEdit: (task: Task) => void;
}

type GroupedTasks = {
	[key in FilterType]: Task[];
};

type GroupLabels = {
	[key in FilterType]: string;
};

const GroupedTaskList: React.FC<GroupedTaskListProps> = ({
	tasks,
	onDelete,
	onEdit,
}) => {
	const initGroupedTasks: GroupedTasks = {
		"in-progress": [],
		pending: [],
		completed: [],
	};

	const groupedTasks = tasks.reduce((acc, task) => {
		acc[task.status].push(task);

		return acc;
	}, initGroupedTasks);

	return (
		<div className="task-list-container">
			{Object.keys(groupedTasks).map((taskItemKey) => {
				const filteredTasks: Task[] =
					groupedTasks[taskItemKey as keyof GroupedTasks];

				return (
					<Accordion
						title={
							<span>
								<span className="group-task-list-title">
									{
										GROUP_LABELS[
											taskItemKey as keyof GroupLabels
										]
									}
								</span>
								<strong>({filteredTasks.length})</strong>
							</span>
						}
						key={`accordion-group-${taskItemKey}`}
					>
						{filteredTasks.length > 0 ? (
							<ul className="task-list">
								{filteredTasks.map((task) => (
									<TaskItem
										key={task.id}
										task={task}
										onDelete={onDelete}
										onEdit={onEdit}
									/>
								))}
							</ul>
						) : (
							<div className="no-tasks">No Tasks Found</div>
						)}
					</Accordion>
				);
			})}
		</div>
	);
};

export default GroupedTaskList;

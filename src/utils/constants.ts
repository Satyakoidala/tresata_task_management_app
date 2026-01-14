/**
 * Group labels for task status categories
 * Used to display headers in the grouped task list
 */
export const GROUP_LABELS = Object.freeze({
	"in-progress": "In Progress",
	pending: "Pending",
	completed: "Completed",
});

/**
 * Task status labels with display information
 * Contains label text and color identifier for each status
 * Used throughout the app to display consistent status indicators
 */
export const TASK_STATUS_LABELS = Object.freeze({
	"in-progress": {
		label: "In Progress", // Display text
		color: "orange", // Color identifier for styling
	},
	pending: {
		label: "Pending",
		color: "graywhite",
	},
	completed: {
		label: "Completed",
		color: "green",
	},
});

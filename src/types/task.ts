/**
 * Filter Type
 * Represents the three possible status states for a task
 */
export type FilterType = "pending" | "in-progress" | "completed";

/**
 * Task Interface
 * Represents a single task in the application with all relevant metadata
 */
export interface Task {
	id: string; // Unique identifier for the task
	title: string | undefined; // Task title
	desc: string | undefined; // Task description
	status: FilterType; // Current status (pending, in-progress, completed)
	createdAt: string; // Timestamp of task creation
	modifiedAt?: string; // Timestamp of last modification (optional)
}

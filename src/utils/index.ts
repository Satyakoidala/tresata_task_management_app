/**
 * Generate unique task ID
 * Uses timestamp + random string to ensure uniqueness
 * @returns {string} Unique task ID in format: "task-{timestamp}-{randomString}"
 */
export const generateId = (): string => {
	return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Format date to readable string format: "Wed 31, July 2024"
 * Uses Intl.DateTimeFormat API for localization support
 * @param {Date} date - The date object to format
 * @returns {string} Formatted date string
 */
export const formatDateUtil = (date: Date) => {
	// Create a formatter for "Wed 31 July 2024" format
	const formatter = new Intl.DateTimeFormat("en-GB", {
		weekday: "short",
		day: "numeric",
		month: "long",
		year: "numeric",
	});

	// Format the date using the created formatter
	const formatted = formatter.format(date);

	// Add comma after day number: "Wed 31 July 2024" → "Wed 31, July 2024"
	return formatted.replace(/(\d+)\s/, "$1, ");
};

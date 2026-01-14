import React, { useState, ReactNode, useId } from "react";
import "../../styles/common/accordion.css";

/**
 * Accordion Component
 *
 * A flexible, reusable accordion that supports both:
 * - Controlled mode: parent manages open/close state via isOpen prop
 * - Uncontrolled mode: component manages its own state with defaultOpen
 *
 * Features:
 * - ARIA labels for accessibility
 * - Smooth chevron rotation animation
 * - Unique IDs for each accordion instance
 */
interface AccordionProps {
	title: string | ReactNode;
	children: ReactNode;
	// External State Props
	isOpen?: boolean;
	onToggle?: (nextState: boolean) => void;
	defaultOpen?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
	title,
	children,
	isOpen: externalIsOpen,
	onToggle,
	defaultOpen = false,
}) => {
	// Internal fallback state
	const [internalIsOpen, setInternalIsOpen] = useState<boolean>(defaultOpen);

	const id = useId();
	const panelId = `panel-${id}`;
	const triggerId = `trigger-${id}`;

	// Determine if the component is controlled by checking if isOpen prop is provided
	const isControlled = externalIsOpen !== undefined;
	const activeIsOpen = isControlled ? externalIsOpen : internalIsOpen;

	// Handle accordion toggle - updates internal state if uncontrolled, calls callback if provided
	const handleToggle = () => {
		const nextState = !activeIsOpen;

		// Update internal state only if this is an uncontrolled component
		if (!isControlled) {
			setInternalIsOpen(nextState);
		}

		// Notify parent of state change if callback exists
		if (onToggle) {
			onToggle(nextState);
		}
	};

	return (
		<div className="accordion-container">
			<h3 className="accordion-header">
				<button
					id={triggerId}
					type="button"
					onClick={handleToggle}
					aria-expanded={activeIsOpen}
					aria-controls={panelId}
					className="accordion-trigger"
				>
					{title}
					<span
						className={`accordion-icon ${activeIsOpen ? "accordion-icon-active" : ""}`}
						aria-hidden="true"
					>
						{/* chevron down svg */}
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							fill="currentColor"
							className="bi bi-chevron-down"
							viewBox="0 0 16 16"
							style={{ transform: "scale(1.2)" }}
						>
							<path
								fillRule="evenodd"
								d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
							/>
						</svg>
					</span>
				</button>
			</h3>

			<div
				id={panelId}
				role="region"
				aria-labelledby={triggerId}
				className={`accordion-panel ${!activeIsOpen ? "accordion-panel-hidden" : ""}`}
			>
				{children}
			</div>
		</div>
	);
};

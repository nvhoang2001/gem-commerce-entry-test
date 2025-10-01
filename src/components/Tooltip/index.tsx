import { useEffect, useRef, useState } from "react";
import ArrowDownIcon from "@/assets/icons/arrow-down.svg?react";
import clsx from "clsx";

interface TooltipProps {
	title?: React.ReactNode;
	children: React.ReactNode;
	delay?: number;
	disable?: boolean;
	containerClassName?: string;
}

type Timer = ReturnType<typeof setTimeout>;

function Tooltip({
	disable = false,
	children,
	title,
	delay = 250,
	containerClassName,
}: TooltipProps) {
	const [visible, setVisible] = useState(false);
	const timeoutRef = useRef<Timer | null>(null);

	const isShowTooltip = visible && !disable;

	function cleanup() {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
			timeoutRef.current = null;
		}
	}

	function showTooltip() {
		timeoutRef.current = setTimeout(() => setVisible(true), delay);
	}

	function hideTooltip() {
		cleanup();
		setVisible(false);
	}

	useEffect(() => {
		return cleanup;
	}, []);

	return (
		<div
			className={clsx("relative inline-block", containerClassName)}
			onMouseEnter={showTooltip}
			onMouseLeave={hideTooltip}>
			{children}
			{isShowTooltip && (
				<div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2  z-50">
					<div className="px-2 py-0.75 rounded-400 bg-gray-900 text-white text-sm shadow-lg whitespace-nowrap">
						{title}
					</div>
					<div className=" flex justify-center">
						<ArrowDownIcon />
					</div>
				</div>
			)}
		</div>
	);
}

export default Tooltip;

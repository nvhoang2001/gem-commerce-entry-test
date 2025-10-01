import MinusIcon from "@/assets/icons/minus.svg?react";
import PlusIcon from "@/assets/icons/plus.svg?react";
import { useEffect, useState } from "react";
import Tooltip from "../Tooltip";

interface IProps {
	value: number;
	min?: number;
	max?: number;
	step?: number;
	name?: string;
	revertBackToPreviousValueWhenMaxInput?: boolean;
	onChange: (value: number) => void;
}

function StepperInput({
	value,
	onChange,
	max = 100,
	min = 0,
	step = 1,
	name,
	revertBackToPreviousValueWhenMaxInput,
}: IProps) {
	const [inputValue, setInputValue] = useState(String(value));

	const isReachedMin = value <= min;
	const isReachedMax = value >= max;

	function normalizeInputValue(str: string) {
		const numberRegex = /[-+]?\d*\.\d{1,2}|[-+]?\d+/;
		const normalizedStr = str.replace(/,/g, ".").match(numberRegex)?.[0] || "";

		return normalizedStr;
	}

	function inputChangeHandler(e: React.ChangeEvent<HTMLInputElement>) {
		const val = e.target.value;

		setInputValue(val);
	}

	const inputOutfocusHandler = () => {
		const normalizedValue = normalizeInputValue(inputValue);
		const inputNumber = Number(normalizedValue) || 0;
		const isMinValue = inputNumber < min;
		const isMaxValue = inputNumber > max;

		if (isMinValue) {
			onChange(min);
			setInputValue(String(min));
			return;
		}

		if (isMaxValue) {
			if (revertBackToPreviousValueWhenMaxInput) {
				onChange(value);
				setInputValue(String(value));
				return;
			}

			onChange(max);
			setInputValue(String(max));
			return;
		}

		onChange(inputNumber);
	};

	function decreaseButtonClickHandler() {
		const currentValue = Number(value) || 0;
		const newValue = currentValue - step;

		onChange(newValue < min ? min : newValue);
	}

	function increaseButtonClickHandler() {
		const currentValue = Number(value) || 0;
		const newValue = currentValue + step;

		onChange(newValue > max ? max : newValue);
	}

	useEffect(() => {
		console.log("value changed", value);

		setInputValue(String(value));
	}, [value]);

	return (
		<div className="relative h-9 bg-gray-900 w-35 rounded-400">
			<Tooltip
				title={`Value must greater than ${min}`}
				containerClassName="[&.relative]:absolute top-0 left-0"
				disable={!isReachedMin}>
				<button
					className="cursor-pointer disabled:cursor-not-allowed size-9 flex justify-center items-center bg-transparent hover:bg-gray-300 rounded-l-400"
					disabled={isReachedMin}
					onClick={decreaseButtonClickHandler}>
					<MinusIcon className={isReachedMin ? "text-gray-100/65" : "text-gray-200"} />
				</button>
			</Tooltip>

			<input
				name={name}
				type="text"
				className="-m-px w-full h-full px-11 py-2 text-center text-xs leading-5 rounded-400 hover:bg-gray-300 outline-0 border border-solid border-transparent focus:border-blue-400"
				value={inputValue}
				onChange={inputChangeHandler}
				onBlur={inputOutfocusHandler}
			/>

			<Tooltip
				title={`Value must smaller than ${max}`}
				disable={!isReachedMax}
				containerClassName="[&.relative]:absolute top-0 right-0 ">
				<button
					className="cursor-pointer disabled:cursor-not-allowed size-9 flex justify-center items-center bg-transparent hover:bg-gray-300 rounded-r-400"
					disabled={isReachedMax}
					onClick={increaseButtonClickHandler}>
					<PlusIcon className={isReachedMax ? "text-gray-100/65" : "text-gray-200"} />
				</button>
			</Tooltip>
		</div>
	);
}

export default StepperInput;

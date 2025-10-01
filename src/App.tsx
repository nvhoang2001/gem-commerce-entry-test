import { useState } from "react";
import Switch from "@/components/Switch";
import { EUNIT, unitOptions } from "@/constants/common";
import StepperInput from "@/components/StepperInput";

const App = () => {
	const [selectedUnit, setSelectedUnit] = useState(EUNIT.PERCENT);
	const [inputValue, setInputValue] = useState(1);

	const maxInputValue = selectedUnit === EUNIT.PERCENT ? 100 : Infinity;

	function unitSelectHandler(value: string) {
		setSelectedUnit(value);

		if (value === EUNIT.PERCENT) {
			const isReachedMax = inputValue > 100;

			setInputValue(isReachedMax ? 100 : inputValue);
		}
	}

	return (
		<div className="w-screen h-screen bg-neutral-950 flex items-center justify-center text-neutral-100">
			<div className="w-70 bg-neutral-800 p-4 rounded-lg">
				<div className="flex items-center justify-between gap-2 mb-4">
					<p className="text-xs leading-5 font-normal text-gray-100 min-w-25">Unit</p>
					<Switch
						value={selectedUnit}
						options={unitOptions}
						onChange={unitSelectHandler}
					/>
				</div>
				<div className="flex items-center justify-between gap-2  ">
					<p className="text-xs leading-5 font-normal text-gray-100 min-w-25">Value</p>
					<StepperInput
						value={inputValue}
						max={maxInputValue}
						revertBackToPreviousValueWhenMaxInput
						onChange={(value) => setInputValue(value)}
					/>
				</div>

				<p className="text-gray-200 text-xs mt-2">
					Lưu ý: Khi nhập số thập phân sẽ chỉ được lấy sau dấu "." 2 số để giá trị hiển
					thị được đẹp nhất
				</p>
			</div>
		</div>
	);
};

export default App;

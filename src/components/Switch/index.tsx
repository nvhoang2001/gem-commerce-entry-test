import clsx from "clsx";
import { ISelectOption } from "../../@types/common";

interface IProps<V = string, L = React.ReactNode> {
	value: V;
	options: ISelectOption<V, L>[];
	onChange: (value: V, option: ISelectOption<V, L>) => void;
}

function Switch<V extends string | number>({ onChange, value, options }: IProps<V>) {
	return (
		<div className="bg-gray-900 rounded-400 h-9 p-0.5 flex gap-0.5">
			{options.map((option) => {
				const isActive = option.value === value;

				return (
					<div
						key={option.value}
						className={clsx(
							"w-[67px] h-8 rounded-300 flex items-center justify-center cursor-pointer transition-colors duration-200 text-xs leading-5 font-medium hover:bg-gray-500",
							isActive ? "text-gray-200 bg-gray-400" : "text-gray-100 bg-transparent",
						)}
						onClick={() => {
							onChange(option.value, option);
						}}>
						{option.label}
					</div>
				);
			})}
		</div>
	);
}

export default Switch;

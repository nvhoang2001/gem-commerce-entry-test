import { ISelectOption } from "../@types/common";

export const EUNIT = {
	PERCENT: "percent",
	PIXEL: "pixel",
};

export const unitOptions: ISelectOption<string, string>[] = [
	{ value: EUNIT.PERCENT, label: "%" },
	{ value: EUNIT.PIXEL, label: "px" },
];

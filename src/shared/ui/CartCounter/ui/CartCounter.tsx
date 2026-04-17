import { memo, ChangeEvent } from 'react';
import s from './CartCounter.module.css';
import classNames from 'classnames';

const MIN_COUNT = 1;
const MAX_COUNT = 99;

type TCartCounterProps = {
	count: number;
	isAddingAvailable?: boolean;
	onChange: (validCount: number) => void;
};

const getValidCount = (count: number) => {
	if (count > MAX_COUNT) return MAX_COUNT;
	if (count < MIN_COUNT) return MIN_COUNT;
	return count;
};

const CartCounterComponent = ({
	count,
	isAddingAvailable = true,
	onChange,
}: TCartCounterProps) => {
	const handleSetCount = (e: ChangeEvent<HTMLInputElement>) => {
		const newCount = Number(e.target.value);
		const validCount = Number.isFinite(newCount)
			? getValidCount(newCount)
			: MIN_COUNT;
		onChange(validCount);
	};

	const handleIncrement = () => {
		onChange(getValidCount(count + 1));
	};

	const handleDecrement = () => {
		onChange(getValidCount(count - 1));
	};

	return (
		<div className={classNames(s['button-count'])}>
			<button
				onClick={handleDecrement}
				className={classNames(s['button-count__minus'])}>
				-
			</button>
			<input
				onChange={handleSetCount}
				type='number'
				className={classNames(s['button-count__num'])}
				value={count}
			/>
			<button
				onClick={handleIncrement}
				className={classNames(s['button-count__plus'])}
				disabled={!isAddingAvailable}>
				+
			</button>
		</div>
	);
};

export const CartCounter = memo(CartCounterComponent);

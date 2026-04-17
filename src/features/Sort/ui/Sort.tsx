import { ChangeEvent, useCallback } from 'react';
import {
	productsActions,
	productsSelectors,
} from 'shared/store/slices/products';
import { useAppDispatch, useAppSelector } from 'shared/store/utils';

interface SortParams {
	title: string;
	value: Sort;
	href: string;
}

const sortParams: SortParams[] = [
	{
		title: 'Дешевые',
		value: 'low-price',
		href: '#',
	},
	{
		title: 'Дорогие',
		value: 'high-price',
		href: '#',
	},
	{
		title: 'Новые',
		value: 'newest',
		href: '#',
	},
	{
		title: 'Старые',
		value: 'oldest',
		href: '#',
	},
];

export const Sort = () => {
	const dispatch = useAppDispatch();
	const sort = useAppSelector(productsSelectors.getSort);

	const handleSortSelect = useCallback(
		(e: ChangeEvent<HTMLSelectElement>) => {
			const newSort = e.target.value as Sort;
			dispatch(productsActions.setSort(newSort));
		},
		[dispatch]
	);

	return (
		<select value={sort} onChange={handleSortSelect}>
			{sortParams.map((p) => (
				<option key={p.title} value={p.value}>
					{p.title}
				</option>
			))}
		</select>
	);
};

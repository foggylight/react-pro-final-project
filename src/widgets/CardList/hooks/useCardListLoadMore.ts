import { useCallback } from 'react';
import { useProducts } from 'shared/store/hooks/useProducts';
import {
	productsActions,
	productsSelectors,
} from 'shared/store/slices/products';
import { useAppDispatch, useAppSelector } from 'shared/store/utils';

export const useCardListLoadMore = () => {
	const dispatch = useAppDispatch();
	const { isFetching, productsCount, products } = useProducts();
	const page = useAppSelector(productsSelectors.getPage);

	const isEndOfList = products.length >= productsCount;

	const handleReachEnd = useCallback(() => {
		if (isEndOfList || isFetching) {
			return;
		}

		dispatch(productsActions.setPage(page + 1));
	}, [dispatch, isEndOfList, isFetching, page]);

	return {
		isFetching,
		isEndOfList,
		handleReachEnd,
	};
};

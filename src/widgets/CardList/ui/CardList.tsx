import { memo } from 'react';
import { Card } from 'features/Card';
import { LoadMore } from 'shared/ui/LoadMore';
import { useCardListLoadMore } from '../hooks/useCardListLoadMore';
import s from './CardList.module.css';
import { useProducts } from 'shared/store/hooks/useProducts';

type CardListProps = {
	title: string;
	withLoadMore?: boolean;
};
const CardListComponent = ({ title, withLoadMore = false }: CardListProps) => {
	const { products } = useProducts();

	const { isEndOfList, isFetching, handleReachEnd } = useCardListLoadMore();

	if (!products.length) {
		return <h1 className='header-title'>Товар не найден</h1>;
	}

	return (
		<div className={s['card-list']}>
			<div className={s['card-list__header']}>
				<h2 className={s['card-list__title']}>{title}</h2>
			</div>
			<div className={s['card-list__items']}>
				{products.map((product) => (
					<Card key={product.id} product={product} />
				))}
			</div>
			{withLoadMore && (
				<LoadMore
					isFetching={isFetching}
					isEndOfList={isEndOfList}
					onReachEnd={handleReachEnd}
				/>
			)}
		</div>
	);
};

export const CardList = memo(CardListComponent);

import { memo } from 'react';
import { useAppSelector } from 'shared/store/utils';
import { CartItem } from '../../CartItem';
import s from '../../CartPage.module.css';
import classNames from 'classnames';
import { cartSelectors } from 'shared/store/slices/cart';

const CartListComponent = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);

	return (
		<div className={classNames(s['cart-list'])}>
			{products.map((p) => (
				<CartItem product={p} key={p.id} />
			))}
		</div>
	);
};

export const CartList = memo(CartListComponent);

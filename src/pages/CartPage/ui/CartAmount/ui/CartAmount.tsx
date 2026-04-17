import { memo, useCallback, useMemo } from 'react';
import { useAppSelector } from 'shared/store/utils';
import s from '../../CartPage.module.css';
import classNames from 'classnames';
import { cartSelectors } from 'shared/store/slices/cart';

const CartAmountComponent = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);
	const { allPrice, allDiscount } = useMemo(
		() =>
			products.reduce(
				(acc, p) => ({
					allPrice: acc.allPrice + p.price * p.count,
					allDiscount: acc.allDiscount + p.discount * p.count,
				}),
				{ allPrice: 0, allDiscount: 0 }
			),
		[products]
	);
	const totalPrice = useMemo(
		() => allPrice - allDiscount,
		[allDiscount, allPrice]
	);
	const order = useMemo(
		() => products.map((p) => ({ id: p.id, count: p.count })),
		[products]
	);

	const handleSubmitCart = useCallback(() => {
		console.log('Отправка заказа на сервер: ', JSON.stringify(order, null, 2));
	}, [order]);

	return (
		<div className={classNames(s['cart-amount'])}>
			<h1 className={classNames(s['cart-amount__title'])}>Ваша корзина</h1>
			<div className={classNames(s['cart-amount__table'])}>
				<div className={classNames(s['cart-amount__table-row'])}>
					<span className={classNames(s['cart-amount__table-title'])}>
						{`Товары (${products.length})`}
					</span>
					<span className={classNames(s['cart-amount__table-value'])}>
						{`${allPrice} ₽`}
					</span>
				</div>
				<div className={classNames(s['cart-amount__table-row'])}>
					<span className={classNames(s['cart-amount__table-title'])}>
						Скидка
					</span>
					<span
						className={classNames(
							s['cart-amount__table-value'],
							s['cart-amount__table-value-discount']
						)}>
						{`${allDiscount} ₽`}
					</span>
				</div>
			</div>
			<div className={classNames(s['cart-amount__total-cost'])}>
				<h2 className={classNames(s['cart-amount__total-cost-title'])}>
					Общая стоимость
				</h2>
				<span className={classNames(s['cart-amount__total-cost-value'])}>
					{`${totalPrice} ₽`}
				</span>
			</div>
			<button
				onClick={handleSubmitCart}
				className={classNames(
					s['button'],
					s['button_type_primary'],
					s['button_type_wide']
				)}>
				Оформить заказ
			</button>
		</div>
	);
};

export const CartAmount = memo(CartAmountComponent);

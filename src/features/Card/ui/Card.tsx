import { memo, useCallback } from 'react';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import s from './Card.module.css';
import { Price } from './Price/ui/Price';
import { useAppSelector } from 'shared/store/utils';
import { cartActions, cartSelectors } from 'shared/store/slices/cart';
import { useAddToCart } from 'shared/hooks/useAddToCart';
import { CartCounter } from 'shared/ui/CartCounter';
import { ProductLikeButton } from 'features/ProductLikeButton';

type CardProps = {
	product: Product;
};

const CardComponent = ({ product }: CardProps) => {
	const { discount, price, name, tags, id, images } = product;
	const dispatch = useDispatch();
	const cartProducts = useAppSelector(cartSelectors.getCartProducts);
	const cartProduct = cartProducts.find((p) => p.id === id);
	const isProductInCart = !!cartProduct;
	const { addProductToCart } = useAddToCart();

	const handleCountChange = useCallback(
		(validCount: number) => {
			dispatch(cartActions.setCartProductCount({ id, count: validCount }));
		},
		[dispatch, id]
	);

	const handleAddToCart = useCallback(() => {
		addProductToCart({ ...product, count: 1 });
	}, [addProductToCart, product]);

	return (
		<article className={s['card']}>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-left']
				)}>
				<span className={s['card__discount']}>{discount}</span>
				{tags.length > 0 &&
					tags.map((t) => (
						<span key={t} className={classNames(s['tag'], s['tag_type_new'])}>
							{t}
						</span>
					))}
			</div>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-right']
				)}>
				<ProductLikeButton productId={product.id} likes={product.likes} />
			</div>
			<Link className={s['card__link']} to={`/products/${id}`}>
				<img
					src={images}
					alt={name}
					className={s['card__image']}
					loading='lazy'
				/>
				<div className={s['card__desc']}>
					<Price price={price} discountPrice={discount} />
					<h3 className={s['card__name']}>{name}</h3>
				</div>
			</Link>
			{isProductInCart ? (
				<CartCounter
					count={cartProduct.count}
					isAddingAvailable={cartProduct.count < cartProduct.stock}
					onChange={handleCountChange}
				/>
			) : (
				<button
					onClick={handleAddToCart}
					disabled={isProductInCart}
					className={classNames(
						s['card__cart'],
						s['card__btn'],
						s['card__btn_type_primary']
					)}>
					В корзину
				</button>
			)}
		</article>
	);
};

export const Card = memo(CardComponent);

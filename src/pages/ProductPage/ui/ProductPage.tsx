import s from './ProductPage.module.css';
import { useLocation, useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { useState } from 'react';
import { ReactComponent as TruckSVG } from 'shared/assets/icons/truck.svg';
import { ReactComponent as QualitySVG } from 'shared/assets/icons/quality.svg';
import { Rating } from 'shared/ui/Rating';
import { ButtonBack } from 'shared/ui/ButtonBack';
import { ReviewList } from 'widgets/ReviewList';
import { WithProtection } from 'shared/store/HOCs/WithProtection';
import { useGetProductQuery } from 'shared/store/api/productsApi';
import { useAppSelector } from 'shared/store/utils';
import { cartActions, cartSelectors } from 'shared/store/slices/cart';
import { CartCounter } from 'shared/ui/CartCounter';
import { useAddToCart } from 'shared/hooks/useAddToCart';
import { useDispatch } from 'react-redux';
import { ProductLikeButton } from 'features/ProductLikeButton';

export const ProductPage = WithProtection(() => {
	const location = useLocation();
	const { pathname } = location;
	const navigate = useNavigate();
	const productId = pathname.split('/').at(-1) || '';
	const dispatch = useDispatch();
	const [localCount, setLocalCount] = useState(1);

	const cartProducts = useAppSelector(cartSelectors.getCartProducts);
	const cartProduct = cartProducts.find((p) => p.id === productId);
	const { addProductToCart } = useAddToCart();

	const { data: product } = useGetProductQuery({ id: productId });

	if (!product) {
		return <></>;
	}

	const { id, name, images, description, price, discount } = product;

	const isProductInCart = !!cartProduct;
	const handleCountInCartChange = (validCount: number) => {
		dispatch(cartActions.setCartProductCount({ id, count: validCount }));
	};

	const handleLocalCountChange = (validCount: number) => {
		setLocalCount(validCount);
	};

	return (
		<>
			<ButtonBack onClick={() => navigate(-1)} />
			<h1 className={classNames(s['header-title'])}>{name}</h1>
			<p className='acticul'>
				Артикул: <b>2388907</b>
			</p>
			<Rating rating={3} />
			<div className={classNames(s['product'])}>
				<div className={classNames(s['product__img-wrapper'])}>
					<img src={images} alt={description} />
				</div>
				<div className={classNames(s['product__desc'])}>
					<div className={classNames(s['price-big'], s['price-wrap'])}>
						<span className={classNames(s['price_old'], s['price_left'])}>
							{`${price} ₽`}
						</span>
						<span className={classNames(s['price_discount'], s['price'])}>
							{`${price - discount} ₽`}
						</span>
					</div>

					{isProductInCart ? (
						<CartCounter
							count={cartProduct.count}
							isAddingAvailable={cartProduct.count < cartProduct.stock}
							onChange={handleCountInCartChange}
						/>
					) : (
						<div className={classNames(s['product__btn-wrap'])}>
							<CartCounter
								count={localCount}
								onChange={handleLocalCountChange}
							/>
							<button
								onClick={() =>
									addProductToCart({ ...product, count: localCount })
								}
								className={classNames(s['button'], s['button_type_primary'])}>
								В корзину
							</button>
						</div>
					)}

					<ProductLikeButton productId={product.id} likes={product.likes} />
					<div className={classNames(s['product__delivery'])}>
						<TruckSVG aria-label='truck' />
						<div className={classNames(s['product__right'])}>
							<h3 className={classNames(s['product__name'])}>
								Доставка по всему Миру!
							</h3>
							<p className={classNames(s['product__text'])}>
								Доставка курьером — <span className='bold'> от 399 ₽</span>
							</p>
							<p className={classNames(s['product__text'])}>
								Доставка в пункт выдачи —
								<span className={classNames(s['product__bold'])}>
									{' '}
									от 199 ₽
								</span>
							</p>
						</div>
					</div>
					<div className={classNames(s['product__delivery'])}>
						<QualitySVG aria-label='quality' />
						<div className={classNames(s['product__right'])}>
							<h3 className={classNames(s['product__name'])}>
								Гарантия качества
							</h3>
							<p className={classNames(s['product__text'])}>
								Если Вам не понравилось качество нашей продукции, мы вернем
								деньги, либо сделаем все возможное, чтобы удовлетворить ваши
								нужды.
							</p>
						</div>
					</div>
				</div>
			</div>
			<div className={classNames(s['product__box'])}>
				<h2 className={classNames(s['product__title'])}>Описание</h2>
				<p className={classNames(s['product__subtitle'])}>Описание demo</p>
				<h2 className={classNames(s['product__title'])}>Характеристики</h2>
				<div className={classNames(s['product__grid'])}>
					<div className={classNames(s['product__naming'])}>Вес</div>
					<div className={classNames(s['product__description'])}>
						1 шт 120-200 грамм
					</div>
					<div className={classNames(s['product__naming'])}>Цена</div>
					<div className={classNames(s['product__description'])}>
						490 ₽ за 100 грамм
					</div>
					<div className={classNames(s['product__naming'])}>Польза</div>
					<div className={classNames(s['product__description'])}>
						<p>
							Большое содержание аминокислот и микроэлементов оказывает
							положительное воздействие на общий обмен веществ собаки.
						</p>
						<p>Способствуют укреплению десен и жевательных мышц.</p>
						<p>
							Развивают зубочелюстной аппарат, отвлекают собаку во время смены
							зубов.
						</p>
						<p>
							Имеет цельную волокнистую структуру, при разжевывание получается
							эффект зубной щетки, лучше всего очищает клыки собак.
						</p>
						<p>Следует учесть высокую калорийность продукта.</p>
					</div>
				</div>
			</div>
			<ReviewList productName={product.name} reviews={product.reviews} />
		</>
	);
});

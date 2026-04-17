import { useActionState, startTransition, ChangeEvent } from 'react';
import { useFormStatus } from 'react-dom';
import classNames from 'classnames';
import s from './ReviewForm.module.css';
import { Rating } from 'shared/ui/Rating';

type ReviewFormState = {
	reviewText: string;
	rating: number;
};

const initialState: ReviewFormState = {
	reviewText: '',
	rating: 0,
};

const SubmitButton = () => {
	const { pending, data } = useFormStatus();
	const isSubmitting =
		pending && data?.has('reviewText') && data?.has('rating');

	return (
		<button
			type='submit'
			className={classNames(s['form__btn'], s['pramary'])}
			disabled={isSubmitting}>
			{isSubmitting ? '...отправка' : 'Отправить отзыв'}
		</button>
	);
};

export const ReviewForm = () => {
	const [state, formAction] = useActionState(
		async (prevState: ReviewFormState, formData: FormData) => {
			const nextState: ReviewFormState = {
				reviewText:
					typeof formData.get('reviewText') === 'string'
						? String(formData.get('reviewText'))
						: prevState.reviewText,
				rating:
					typeof formData.get('rating') === 'string'
						? Number(formData.get('rating'))
						: prevState.rating,
			};

			const isSubmit = formData.has('reviewText') && formData.has('rating');

			if (!isSubmit) {
				return nextState;
			}

			await new Promise((resolve) => setTimeout(resolve, 1000));
			console.log('Отправка: ', nextState);

			return initialState;
		},
		initialState
	);

	const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
		const formData = new FormData();
		formData.set('reviewText', e.target.value);
		startTransition(() => {
			formAction(formData);
		});
	};

	const handleRatingChange = (rating: number) => {
		const formData = new FormData();
		formData.set('rating', String(rating));
		startTransition(() => {
			formAction(formData);
		});
	};

	return (
		<form className={s['form']} action={formAction}>
			<Rating isEdit rating={state.rating} onChange={handleRatingChange} />
			<input type='hidden' name='rating' value={state.rating} />
			<textarea
				className={classNames(s['input'], s['textarea'])}
				name='reviewText'
				id='reviewText'
				placeholder='Напишите текст отзыва'
				value={state.reviewText}
				onChange={handleChange}></textarea>
			<SubmitButton />
		</form>
	);
};

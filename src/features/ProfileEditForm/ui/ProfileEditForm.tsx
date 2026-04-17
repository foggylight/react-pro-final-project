import classNames from 'classnames';
import s from './ProfileEditForm.module.css';

export const ProfileEditForm = () => {
	return (
		<>
			<h1 className={s['form__title']}>Мои данные</h1>
			<form className={classNames(s['form'], s['form'])}>
				<div className={s['form__row']}>
					<label className={s['form__label']} htmlFor='name'>
						{''}
						<input
							className={s['input']}
							name='name'
							id='name'
							type='text'
							placeholder='Введите ваше имя'
						/>
					</label>
					<label className={s['form__label']} htmlFor='about'>
						{''}
						<input
							className={s['input']}
							name='about'
							id='about'
							type='text'
							placeholder='Описание профессии'
						/>
					</label>
				</div>
				<div className={s['form__row']}>
					<label className={s['form__label']} htmlFor='avatar'>
						{''}
						<input
							className={s['input']}
							name='avatar'
							id='avatar'
							type='url'
							placeholder='Введите ссылку на аватарку'
						/>
					</label>
					<label className={s['form__label']} htmlFor='email'>
						{''}
						<input
							className={s['input']}
							name='email'
							id='email'
							type='text'
							placeholder='email'
						/>
					</label>
				</div>

				<button
					type='submit'
					className={classNames(
						s['form__btn'],
						s['secondary'],
						s['maxContent']
					)}>
					Сохранить
				</button>
			</form>
		</>
	);
};

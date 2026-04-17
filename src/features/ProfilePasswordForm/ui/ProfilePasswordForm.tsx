import classNames from 'classnames';
import s from './ProfilePasswordForm.module.css';

export const ProfilePasswordForm = () => {
	return (
		<>
			<h2 className={s['form__title']}>Изменить пароль</h2>
			<form className={classNames(s['form'], s['form'])}>
				<div className={classNames(s['form__row'], s['form__row_min'])}>
					<label className={s['form__label']} htmlFor='password'>
						{''}
						<input
							className={s['input']}
							name='password'
							id='password'
							type='password'
							placeholder='Пароль'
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

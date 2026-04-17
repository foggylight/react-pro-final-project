import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import s from './Modal.module.css';

type ModalProps = {
	isOpen?: boolean;
	onClose?: () => void;
};

export const Modal = ({ isOpen, onClose }: ModalProps) => {
	const [isVisible, setIsVisible] = useState(true);
	const closeButtonRef = useRef<HTMLButtonElement | null>(null);
	const dialogRoot = document.getElementById('dialog-root') ?? document.body;
	const isModalOpen = isOpen ?? isVisible;

	const handleClose = useCallback(() => {
		if (onClose) {
			onClose();
			return;
		}

		setIsVisible(false);
	}, [onClose]);

	useEffect(() => {
		if (!isModalOpen) {
			return;
		}

		closeButtonRef.current?.focus();

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				handleClose();
			}
		};

		window.addEventListener('keydown', handleKeyDown);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [handleClose, isModalOpen]);

	if (!isModalOpen) {
		return null;
	}

	return createPortal(
		<div className={s['overlay']}>
			<button
				type='button'
				aria-label='Закрыть модальное окно'
				className={s['backdrop']}
				onClick={handleClose}
			/>
			<div
				role='dialog'
				aria-modal='true'
				aria-labelledby='modal-title'
				aria-describedby='modal-description'
				className={s['modal']}>
				<button
					ref={closeButtonRef}
					type='button'
					aria-label='Закрыть модальное окно'
					className={s['closeButton']}
					onClick={handleClose}>
					×
				</button>
				<h2 id='modal-title' className={s['title']}>
					Заголовок
				</h2>
				<p id='modal-description' className={s['description']}>
					Текст
				</p>
			</div>
		</div>,
		dialogRoot
	);
};

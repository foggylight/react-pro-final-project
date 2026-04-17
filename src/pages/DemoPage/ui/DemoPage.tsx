import { useRef, useState } from 'react';
import { Modal } from 'shared/ui/Modal';
import { Button } from '@mui/material';

export const DemoPage = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const openModalButtonRef = useRef<HTMLButtonElement | null>(null);
	const clickCountRef = useRef(0);
	const clickCountTextRef = useRef<HTMLSpanElement | null>(null);

	const handleOpenModal = () => {
		clickCountRef.current += 1;
		if (clickCountTextRef.current) {
			clickCountTextRef.current.textContent = String(clickCountRef.current);
		}

		console.log(clickCountRef.current);
		setIsModalOpen(true);
	};

	const handleCloseModal = () => {
		setIsModalOpen(false);
		openModalButtonRef.current?.focus();
	};

	return (
		<>
			<Modal isOpen={isModalOpen} onClose={handleCloseModal} />
			<Button
				ref={openModalButtonRef}
				sx={{
					m: 2,
					width: 'fit-content',
					'&:focus, &.Mui-focusVisible': {
						outline: '2px solid #feba0c',
						outlineOffset: '2px',
					},
				}}
				onClick={handleOpenModal}>
				Открыть модальное окно
			</Button>
			<p>
				Кликов: <span ref={clickCountTextRef}>0</span>
			</p>
		</>
	);
};

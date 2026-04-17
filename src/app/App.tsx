import './styles/normalize.css';
import './styles/styles.css';
import { useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from 'widgets/Header';
import { Sort } from 'features/Sort';
import { Footer } from 'widgets/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Modal } from 'shared/ui/Modal';
import { Button } from '@mui/material';

export const App = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const openModalButtonRef = useRef<HTMLButtonElement | null>(null);

	const handleOpenModal = () => {
		setIsModalOpen(true);
	};

	const handleCloseModal = () => {
		setIsModalOpen(false);
		openModalButtonRef.current?.focus();
	};

	return (
		<>
			<Header />
			<Sort />
			<Outlet />
			<ToastContainer
				position='top-right'
				autoClose={5000}
				hideProgressBar={false}
				pauseOnHover
				theme='colored'
			/>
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
			<Footer />
		</>
	);
};

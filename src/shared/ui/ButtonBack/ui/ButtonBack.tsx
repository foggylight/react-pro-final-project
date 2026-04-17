import { ReactComponent as BackSvg } from './../../../assets/icons/back.svg';

export const ButtonBack = ({ onClick }: { onClick: () => void }) => {
	return (
		<button onClick={onClick}>
			<BackSvg />
		</button>
	);
};

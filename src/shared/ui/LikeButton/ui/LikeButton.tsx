import s from './LikeButton.module.css';
import { ReactComponent as LikeSvg } from './../../../assets/icons/like.svg';
import classNames from 'classnames';

type TLikeButtonProps = {
	isActive: boolean;
	onClick: () => void;
	disabled?: boolean;
};

export const LikeButton = ({
	isActive,
	onClick,
	disabled = false,
}: TLikeButtonProps) => {
	return (
		<button
			className={classNames(s['card__favorite'], {
				[s['card__favorite_is-active']]: isActive,
			})}
			onClick={onClick}
			disabled={disabled}>
			<LikeSvg />
		</button>
	);
};

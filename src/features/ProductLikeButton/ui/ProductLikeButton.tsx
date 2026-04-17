import { toast } from 'react-toastify';
import { LikeButton } from 'shared/ui/LikeButton';
import { useAppSelector } from 'shared/store/utils';
import { userSelectors } from 'shared/store/slices/user';
import {
	IErrorResponse,
	useDeleteLikeProductMutation,
	useSetLikeProductMutation,
} from 'shared/store/api/productsApi';
import { isLiked } from 'shared/utils';

type TProductLikeButtonProps = {
	productId: string;
	likes: Like[];
};

export const ProductLikeButton = ({
	productId,
	likes,
}: TProductLikeButtonProps) => {
	const accessToken = useAppSelector(userSelectors.getAccessToken);
	const user = useAppSelector(userSelectors.getUser);

	const [setLike] = useSetLikeProductMutation();
	const [deleteLike] = useDeleteLikeProductMutation();

	const isActive = isLiked(likes, user?.id);

	const handleToggleLike = async () => {
		if (!accessToken) {
			toast.warning('Вы не авторизованы');
			return;
		}

		const response = isActive
			? await deleteLike({ id: `${productId}` })
			: await setLike({ id: `${productId}` });

		if (response.error) {
			const error = response.error as IErrorResponse;
			toast.error(error.data.message);
		}
	};

	return <LikeButton isActive={isActive} onClick={handleToggleLike} />;
};

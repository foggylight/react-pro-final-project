import { ButtonBack } from 'shared/ui/ButtonBack';
import { WithProtection } from 'shared/store/HOCs/WithProtection';
import { useNavigate } from 'react-router-dom';
import { ProfileEditForm } from 'features/ProfileEditForm';
import { ProfilePasswordForm } from 'features/ProfilePasswordForm';

export const ProfilePage = WithProtection(() => {
	const navigate = useNavigate();

	return (
		<>
			<ButtonBack onClick={() => navigate(-1)} />
			<ProfileEditForm />
			<ProfilePasswordForm />
		</>
	);
});

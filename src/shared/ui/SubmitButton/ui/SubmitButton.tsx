import LoadingButton, { LoadingButtonProps } from '@mui/lab/LoadingButton';

type TSubmitButtonProps = Omit<
	LoadingButtonProps,
	'type' | 'loading' | 'disabled' | 'fullWidth' | 'variant'
> & {
	isSubmitted: boolean;
	isValid: boolean;
	isSubmitting: boolean;
};

export const SubmitButton = ({
	isSubmitted,
	isValid,
	isSubmitting,
	children,
	sx,
	...props
}: TSubmitButtonProps) => {
	return (
		<LoadingButton
			type='submit'
			disabled={isSubmitted && (!isValid || isSubmitting)}
			loading={isSubmitting}
			fullWidth
			variant='contained'
			sx={sx ?? { mt: 3, mb: 2 }}
			{...props}>
			{children}
		</LoadingButton>
	);
};

import { TextField, TextFieldProps } from '@mui/material';

type TInputProps = Omit<TextFieldProps, 'error' | 'helperText'> & {
	errorText?: TextFieldProps['helperText'];
};

export const Input = ({
	fullWidth,
	margin,
	required = true,
	errorText,
	...props
}: TInputProps) => {
	return (
		<TextField
			fullWidth={fullWidth ?? true}
			margin={margin ?? 'normal'}
			required={required}
			error={!!errorText}
			helperText={errorText}
			{...props}
		/>
	);
};

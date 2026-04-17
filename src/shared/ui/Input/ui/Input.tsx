import { forwardRef } from 'react';
import { TextField, TextFieldProps } from '@mui/material';

type TInputProps = Omit<TextFieldProps, 'error' | 'helperText'> & {
	errorText?: TextFieldProps['helperText'];
};

export const Input = forwardRef<HTMLInputElement, TInputProps>(
	({ fullWidth, margin, required = true, errorText, ...props }, ref) => {
		return (
			<TextField
				fullWidth={fullWidth ?? true}
				margin={margin ?? 'normal'}
				required={required}
				error={!!errorText}
				helperText={errorText}
				inputRef={ref}
				{...props}
			/>
		);
	}
);

Input.displayName = 'Input';

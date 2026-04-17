import { CircularProgress, CircularProgressProps } from '@mui/material';
type TLoaderProps = CircularProgressProps;

export const Loader = (props: TLoaderProps) => {
	return <CircularProgress {...props} />;
};

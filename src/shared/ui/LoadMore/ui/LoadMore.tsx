import { Alert, Stack } from '@mui/material';
import { useCallback, useLayoutEffect, useRef } from 'react';
import { Loader } from 'shared/ui/Loader';

type TLoadMoreProps = {
	isFetching: boolean;
	isEndOfList: boolean;
	onReachEnd: () => void;
	threshold?: number;
};

export const LoadMore = ({
	isFetching,
	isEndOfList,
	onReachEnd,
	threshold = 0.5,
}: TLoadMoreProps) => {
	const ref = useRef<HTMLDivElement>(null);

	const handleReachEnd = useCallback(() => {
		if (!isEndOfList && !isFetching) {
			onReachEnd();
		}
	}, [isEndOfList, isFetching, onReachEnd]);

	useLayoutEffect(() => {
		let observer: IntersectionObserver | undefined;

		if (!isEndOfList && ref.current) {
			const options: IntersectionObserverInit = { threshold };
			const callback: IntersectionObserverCallback = (entries) => {
				if (entries[0].isIntersecting) {
					handleReachEnd();
				}
			};

			observer = new IntersectionObserver(callback, options);
			observer.observe(ref.current);
		}

		return () => {
			observer?.disconnect();
		};
	}, [handleReachEnd, isEndOfList, threshold]);

	return (
		<Stack
			ref={ref}
			direction='row'
			justifyContent='center'
			alignItems='center'
			sx={{ my: 5 }}>
			{isFetching && <Loader />}
			{isEndOfList && <Alert severity='success'>End of list!</Alert>}
		</Stack>
	);
};

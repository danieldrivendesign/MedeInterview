import { Route, Routes } from 'react-router-dom';
import { useAppSelector } from '@redux/reduxHooks';
import { lazy, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Spinner } from '@blueprintjs/core';

const HomePage = lazy(() => import('@components/Home/HomePage'));
const UserProfile = lazy(() => import('@components/UserProfile/UserProfile'));

export default function PageContent() {
	const isReady = useAppSelector(s => s.app.hasAccess);

	if (!isReady) {
		return (
			<div className="page-content">
				<Loader/>
			</div>
		);
	}

	return (
		<div className="page-content">
			<ErrorBoundary fallback={<ErrorContent/>}>
				<Suspense fallback={<Loader/>}>
					<Routes>
						<Route path="/" index element={<HomePage/>}/>
						<Route path="user-profile" index element={<UserProfile/>}/>
						<Route path="*" element={<PageNotFound/>}/>
					</Routes>
				</Suspense>
			</ErrorBoundary>
		</div>
	);
}

const Loader = () => <Spinner className="page-spinner" aria-label="Loading page" intent="primary"/>;

const ErrorContent = () => (
	<div className="page-error">
		<h2>Something went wrong.</h2>
		<p>Please try refreshing the page, or contact support if the problem persists.</p>
	</div>
);

const PageNotFound = () => (
	<div className="page-not-found">
		<h2>404 - Page Not Found</h2>
		<p>The page you are looking for does not exist.</p>
	</div>
);

import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';

const REDIRECTS: Record<string, string> = {
	'/privacy': '/wiki/privacy',
	'/rules': '/wiki/rules',
	'/screenshare': '/wiki/screenshare'
};

export const handle: Handle = async ({ event, resolve }) => {
	// Normalize trailing slashes
	const pathname = event.url.pathname.replace(/\/$/, '') || '/';

	if (REDIRECTS[pathname]) {
		redirect(301, REDIRECTS[pathname]);
	}

	return resolve(event);
};

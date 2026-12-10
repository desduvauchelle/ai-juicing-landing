import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { getDictionary } from '@/i18n'
import { defaultLocale, isSupportedLocale } from '@/i18n/config'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { NotFoundContent } from '@/components/layout/NotFoundContent'

// Root fallback for URLs that never reach `[locale]/layout.tsx`: paths that
// match no route at all, and the layout's own non-locale `notFound()` guard
// (a layout cannot be caught by its own segment's not-found). It renders the
// same chrome as the locale layout so every 404 looks like the site.
export const metadata: Metadata = { title: 'Page not found' }

export default async function RootNotFound() {
	const requested = (await headers()).get('x-locale') ?? defaultLocale
	const locale = isSupportedLocale(requested) ? requested : defaultLocale
	const dict = await getDictionary(locale)
	return (
		<>
			<a href="#main-content" className="skip-link">{dict['a11y.skip.to.content']}</a>
			<Header dict={dict} locale={locale} />
			<main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
				<NotFoundContent dict={dict} locale={locale} />
			</main>
			<Footer dict={dict} locale={locale} />
		</>
	)
}

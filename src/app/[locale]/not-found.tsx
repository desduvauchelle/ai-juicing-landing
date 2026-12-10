import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { getDictionary } from '@/i18n'
import { defaultLocale, isSupportedLocale } from '@/i18n/config'
import { NotFoundContent } from '@/components/layout/NotFoundContent'

// Rendered inside `[locale]/layout.tsx` (header, footer, skip link, theme) for
// every notFound() thrown by a page under the locale segment. Next adds the
// `noindex` robots tag and the 404 status itself.
export const metadata: Metadata = { title: 'Page not found' }

export default async function LocaleNotFound() {
	const requested = (await headers()).get('x-locale') ?? defaultLocale
	const locale = isSupportedLocale(requested) ? requested : defaultLocale
	return <NotFoundContent dict={await getDictionary(locale)} locale={locale} />
}

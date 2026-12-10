import Link from 'next/link'
import type { Dictionary } from '@/i18n'
import { localizedPath } from '@/lib/i18n-utils'

export function NotFoundContent({ dict, locale }: { dict: Dictionary; locale: string }) {
	return (
		<div className="hub-width py-24 md:py-32">
			<p className="eyebrow">404</p>
			<h1 className="text-4xl md:text-5xl font-bold mb-4">{dict['notfound.heading']}</h1>
			<p className="text-base-content/70 max-w-xl mb-10">{dict['notfound.body']}</p>
			<div className="flex flex-wrap items-center gap-4">
				<Link className="btn hub-button" href={localizedPath('/', locale)}>{dict['notfound.cta.home']}</Link>
				<Link className="text-link" href={localizedPath('/projects', locale)}>{dict['notfound.cta.projects']}</Link>
				<Link className="text-link" href={localizedPath('/blog', locale)}>{dict['notfound.cta.blog']}</Link>
			</div>
		</div>
	)
}

import { ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

/** Shared building blocks for the header mega-menu panels (Figma "Menu column", "Bottom bar", case card). */

export type MenuLink = { label: string; href: string; tag?: string; text?: string }

export function MenuHeading({
  icon: Icon,
  label,
  href,
}: {
  icon: LucideIcon
  label: string
  href?: string
}) {
  const inner = (
    <>
      <Icon aria-hidden="true" size={18} strokeWidth={2} />
      <span className="type-label uppercase">{label}</span>
    </>
  )
  const cls = 'mb-[6px] flex items-center gap-8 border-b border-ink/12 pb-12 text-muted'
  if (!href) return <p className={cls}>{inner}</p>
  return (
    <Link href={href} className={`group ${cls} hover:text-ink`}>
      {inner}
      <ArrowRight
        aria-hidden="true"
        size={16}
        strokeWidth={2}
        className="ml-auto transition-transform duration-[var(--duration-fast)] group-hover:translate-x-4"
      />
    </Link>
  )
}

/** Plain links (Figma "Link → …"). With `text`, each link gets a one-line description under it. */
export function MenuLinks({ links }: { links: MenuLink[] }) {
  return (
    <ul className="flex flex-col">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="group flex flex-col gap-[2px] py-[7px]">
            <span className="type-ui flex items-center gap-8">
              <span className="underline-offset-4 group-hover:underline">{l.label}</span>
              {l.tag && (
                <span className="type-label rounded-pill bg-lime px-8 py-[3px] text-ink uppercase">
                  {l.tag}
                </span>
              )}
            </span>
            {l.text && <span className="type-body-s text-muted">{l.text}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function MenuColumn({
  icon,
  heading,
  href,
  links,
}: {
  icon: LucideIcon
  heading: string
  href?: string
  links: MenuLink[]
}) {
  return (
    <div className="flex flex-col gap-[2px]">
      <MenuHeading icon={icon} label={heading} href={href} />
      <MenuLinks links={links} />
    </div>
  )
}

const textLink =
  'type-ui inline-flex items-center gap-4 underline decoration-1 underline-offset-4 hover:decoration-2'

/** Figma "Bottom bar": tag + one line + link on the left, "View all …" on the right. */
export function MenuBottomBar({
  tag,
  text,
  link,
  all,
}: {
  tag: string
  text: string
  link: { label: string; href: string; srLabel?: string }
  all: { label: string; href: string }
}) {
  return (
    <div className="flex items-center justify-between gap-24 rounded-md bg-paper py-16 pr-20 pl-16">
      <p className="flex items-center gap-[14px]">
        <span className="type-label shrink-0 rounded-pill bg-ink px-[10px] py-4 text-white uppercase">
          {tag}
        </span>
        <span className="type-ui">{text}</span>
        <Link href={link.href} className={`${textLink} shrink-0`}>
          {link.label}
          {link.srLabel && <span className="sr-only"> {link.srLabel}</span>}
          <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
        </Link>
      </p>
      <Link href={all.href} className={`${textLink} shrink-0`}>
        {all.label}
        <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
      </Link>
    </div>
  )
}

/**
 * Figma "Featured case study": ink card with eyebrow, title and "Read …" link; photo on top when given.
 * Without a photo (Resources) the body fills the card.
 */
export function MenuFeatureCard({
  image,
  eyebrow,
  title,
  meta,
  link,
}: {
  image?: { src: string; alt: string; width: number; height: number }
  eyebrow: string
  title: string
  meta?: string
  link: { label: string; href: string }
}) {
  return (
    <Link
      href={link.href}
      className="on-dark group flex flex-col overflow-hidden rounded-md bg-ink text-white"
    >
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="312px"
          className="h-[208px] w-full object-cover"
        />
      )}
      <span className={`flex flex-col gap-8 ${image ? 'p-20' : 'h-full p-24'}`}>
        <span className="type-label text-lime uppercase">{eyebrow}</span>
        <span className="type-title">{title}</span>
        {meta && <span className="type-body-s text-paper-muted">{meta}</span>}
        {!image && <span className="grow" />}
        <span className="type-ui inline-flex items-center gap-[6px] pt-4">
          <span className="underline-offset-4 group-hover:underline">{link.label}</span>
          <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
        </span>
      </span>
    </Link>
  )
}

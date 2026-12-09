/**
 * Enquiry popup — no Figma design; layout requested by the team from a reference (brand promise + stats left,
 * short form + client logos right). Numbers come from the About page and the Home hero so they never disagree.
 * DUMMY: the same placeholder numbers and fictional client logos as Home / About until real ones are approved.
 */
import { numbers } from './about'
import { hero, trustedBy } from './home'

const stat = (label: string) => numbers.stats.find((s) => s.label.startsWith(label))!

export const enquiryPopup = {
  titleLines: ['Turn your idea into', 'measurable growth.'],
  intro: 'One senior team for your website, software, marketing and AI automation — measured in results, not activity.',
  avatars: hero.socialProof.avatars.slice(0, 3),
  proof: hero.socialProof.text,
  stats: [
    { value: stat('projects').value, label: 'Projects delivered' },
    { value: stat('people').value, label: 'In-house experts' },
    { value: stat('clients').value.replace('*', ''), label: 'Client retention after a year' },
    { value: '6 wks', label: 'Typical time to first result' },
  ],
  formTitle: 'Let’s build your growth system.',
  formIntro: 'Tell us a little — a senior lead replies within one business day.',
  clientsLabel: 'Trusted by our clients',
  clients: trustedBy.clients.slice(0, 6),
}

/** Pages where the popup never opens by itself (forms of their own, legal pages, confirmations). */
export const ENQUIRY_POPUP_EXCLUDED = [/^\/contact/, /^\/careers/, /^\/privacy/, /^\/terms/, /^\/cookies/]

/** Opens once per visit after this delay, or earlier when the mouse leaves towards the tab bar (desktop). */
export const ENQUIRY_POPUP_DELAY_MS = 30_000
/** After the visitor closes it, it doesn't open by itself again for this long. */
export const ENQUIRY_POPUP_SNOOZE_DAYS = 7

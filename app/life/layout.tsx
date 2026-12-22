import {redirect} from 'next/navigation'
import {isOwner} from '@/lib/owner/session'
import {LIFE_SOON_PATH, NEW_LIFE} from '@/lib/owner/paths'

export const dynamic = 'force-dynamic'

/** Frozen (owner, 22.12.2026): this old LIFE is never drawn. The middleware answers first; this is the server's own lock. */
export default async function LifeLayout(): Promise<never> {
  redirect((await isOwner()) ? NEW_LIFE : LIFE_SOON_PATH)
}

/**
 * Newsletter Resource (Scaffald/SaaS#1396)
 *
 * Opt-in only. A signed-in user subscribing their own address is added
 * straight away; anyone else gets a confirmation email and is added when they
 * confirm (double opt-in). Unsubscribing is NevarMail's: the link and the
 * one-click header in every issue, or `setPreference({ subscribed: false })`.
 */

import { Resource } from './base.js'

export interface NewsletterSubscribeParams {
  /** Omit to subscribe the signed-in user's own address. */
  email?: string | null
  /** Where the sign-up came from, e.g. `footer`, `settings`, `onboarding`. */
  source?: string
}

/**
 * `subscribed`: on the list now (a member's own address).
 * `pending`: a confirmation email is on its way. The same answer whether or
 * not the address was already subscribed, so the form reveals nothing.
 */
export interface NewsletterSubscribeResult {
  status: 'subscribed' | 'pending'
}

export interface NewsletterConfirmResult {
  status: 'confirmed'
}

export interface NewsletterPreference {
  subscribed: boolean
  /** Turned off by Scaffald for this address; the user can't turn it on. */
  blocked: boolean
  /** False after a hard bounce or a spam complaint. */
  deliverable: boolean
}

export class Newsletter extends Resource {
  /** Sign up. Public; with a session and no `email`, subscribes the caller. */
  async subscribe(params: NewsletterSubscribeParams = {}): Promise<NewsletterSubscribeResult> {
    return this.post<NewsletterSubscribeResult>('/v1/newsletter/subscribe', params)
  }

  /** Confirm a double opt-in with the token from the email's link. Public. */
  async confirm(token: string): Promise<NewsletterConfirmResult> {
    return this.post<NewsletterConfirmResult>('/v1/newsletter/confirm', { token })
  }

  /** Whether the caller is on the newsletter. Auth required. */
  async getPreference(): Promise<NewsletterPreference> {
    return this.get<NewsletterPreference>('/v1/newsletter/preference')
  }

  /** Turn the newsletter on or off for the caller. Auth required. */
  async setPreference(params: { subscribed: boolean }): Promise<NewsletterPreference> {
    return this.put<NewsletterPreference>('/v1/newsletter/preference', params)
  }
}

import { Resource } from './base'

// ============================================================================
// Type Definitions
// ============================================================================

/**
 * Every value of the database's `core.notification_type` enum, in the
 * database's own order. This is the list `GET /v1/notifications?type=` accepts
 * and the only values a stored notification's `type` can hold.
 *
 * The api keeps its own copy (`functions/api/lib/db-enums.ts` in Scaffald/SaaS),
 * checked against the generated database types. A migration that adds a value
 * has to add it here too.
 */
export const NOTIFICATION_TYPES = [
  'success',
  'warning',
  'info',
  'job.match',
  'app.submitted',
  'app.status_changed',
  'interview.scheduled',
  'offer.extended',
  'hiring.decision',
  'team.invite',
  'team.assigned',
  'team.commented',
  'team.role_changed',
  'profile.viewed',
  'profile.unlocked',
  'review.new',
  'review.reply',
  'skill.endorse',
  'acct.verify',
  'acct.password_reset',
  'payment.success',
  'payment.failed',
  'sub.renewal',
  'bgcheck.completed',
  'profile.reminder',
  'reengage',
  'feature.announcement',
  'platform.update',
  'message.received',
  'system.cron_failure',
  'profile.completion_reminder',
  'application.status_stale',
  'system.digest_daily',
  'system.digest_weekly',
  'inquiry.created',
  'inquiry.sent',
  'inquiry.comment_added',
  'inquiry.section_accepted',
  'inquiry.fully_accepted',
  'inquiry.capability_answered',
  'inquiry.updated',
  'inquiry.reminder',
  'connection.request',
  'connection.accepted',
  'community.post_comment',
  'community.post_rating',
  'community.reputation_change',
  'community.new_follower',
  'community.followed_user_post',
  'community.karma_received',
  'referral.joined',
  'referral.onboarded',
] as const

export type NotificationType = (typeof NOTIFICATION_TYPES)[number]

/**
 * Which half of a user's notifications a list returns. `personal` (the api's
 * default) leaves out operational types such as `system.cron_failure`;
 * `operations` returns only those.
 */
export type NotificationScope = 'personal' | 'operations'

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  read_at?: string | null
  metadata?: Record<string, unknown> | null
  action_url?: string | null
  created_at: string
  updated_at?: string
}

export interface ListNotificationsParams {
  read?: boolean
  type?: NotificationType
  /** Defaults to `personal` on the server. */
  scope?: NotificationScope
  page?: number
  limit?: number
}

export interface NotificationsListResponse {
  data: Notification[]
  pagination: {
    total: number
    page: number
    limit: number
    total_pages: number
  }
}

export interface NotificationResponse {
  data: Notification
}

/**
 * The app mode a count or bulk update is scoped to. The inbox shows one mode at
 * a time; a type that belongs only to the other mode is left out, and anything
 * shared counts in both. Operational types are always left out.
 */
export type NotificationAudience = 'worker' | 'employer'

export interface NotificationAudienceParams {
  /** Omit for the mode-blind behaviour (every personal notification). */
  audience?: NotificationAudience
}

export interface UnreadCountResponse {
  data: {
    unread_count: number
  }
}

export interface MarkAllAsReadResponse {
  data: {
    updated_count: number
  }
}

export interface DeleteAllResponse {
  data: {
    deleted_count: number
  }
}

// Preferences Types
export interface QuietHours {
  enabled: boolean
  start: string // Format: HH:MM
  end: string // Format: HH:MM
}

export interface NotificationTypeSettings {
  email: boolean
  push: boolean
}

export interface NotificationPreferences {
  user_id: string
  email_notifications: boolean
  push_notifications: boolean
  notification_types: Record<string, NotificationTypeSettings>
  quiet_hours?: QuietHours
}

export interface UpdatePreferencesParams {
  email_notifications?: boolean
  push_notifications?: boolean
  notification_types?: Record<string, Partial<NotificationTypeSettings>>
  quiet_hours?: QuietHours
}

export interface PreferencesResponse {
  data: NotificationPreferences
}

// ============================================================================
// Notifications Resource
// ============================================================================

/**
 * Notifications Resource
 * Handles user notifications and preferences
 */
export class Notifications extends Resource {
  /**
   * List notifications with filtering and pagination
   */
  async list(params?: ListNotificationsParams): Promise<NotificationsListResponse> {
    return super.get<NotificationsListResponse>('/v1/notifications', params)
  }

  /**
   * Get notification by ID
   */
  async getById(id: string): Promise<NotificationResponse> {
    return super.get<NotificationResponse>(`/v1/notifications/${id}`)
  }

  /**
   * Mark a notification as read
   */
  async markAsRead(id: string): Promise<NotificationResponse> {
    return this.patch<NotificationResponse>(`/v1/notifications/${id}/read`, {})
  }

  /**
   * Mark a notification as unread
   */
  async markAsUnread(id: string): Promise<NotificationResponse> {
    return this.patch<NotificationResponse>(`/v1/notifications/${id}/unread`, {})
  }

  /**
   * Mark all unread notifications as read. With `audience`, only what the inbox
   * shows in that mode: the other mode's notifications stay unread.
   */
  async markAllAsRead(params?: NotificationAudienceParams): Promise<MarkAllAsReadResponse> {
    return this.post<MarkAllAsReadResponse>(`/v1/notifications/read-all${audienceQuery(params)}`)
  }

  /**
   * Delete a notification
   */
  async delete(id: string): Promise<void> {
    return this.del<void>(`/v1/notifications/${id}`)
  }

  /**
   * Delete all notifications
   */
  async deleteAll(): Promise<DeleteAllResponse> {
    return this.del<DeleteAllResponse>('/v1/notifications')
  }

  /**
   * Get notification preferences
   */
  async getPreferences(): Promise<PreferencesResponse> {
    return super.get<PreferencesResponse>('/v1/notifications/preferences')
  }

  /**
   * Update notification preferences
   */
  async updatePreferences(params: UpdatePreferencesParams): Promise<PreferencesResponse> {
    return this.patch<PreferencesResponse>('/v1/notifications/preferences', params)
  }

  /**
   * Get unread notification count. With `audience`, the exact count the inbox
   * shows in that mode.
   */
  async getUnreadCount(params?: NotificationAudienceParams): Promise<UnreadCountResponse> {
    return super.get<UnreadCountResponse>(
      `/v1/notifications/unread-count${audienceQuery(params)}`
    )
  }
}

function audienceQuery(params?: NotificationAudienceParams): string {
  return params?.audience ? `?audience=${encodeURIComponent(params.audience)}` : ''
}

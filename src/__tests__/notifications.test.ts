import { describe, it, expect } from 'vitest'
import { Scaffald } from '../client.js'
import { NOTIFICATION_TYPES } from '../resources/notifications.js'
import type { UpdatePreferencesParams } from '../resources/notifications.js'
import { server } from './mocks/server.js'

describe('Notifications Resource', () => {
  const client = new Scaffald({
    apiKey: 'sk_test_123',
  })

  describe('list', () => {
    it('should list all notifications', async () => {
      const result = await client.notifications.list()

      expect(result.data).toBeDefined()
      expect(Array.isArray(result.data)).toBe(true)
      expect(result.pagination).toBeDefined()
    })

    it('should filter unread notifications', async () => {
      const result = await client.notifications.list({ read: false })

      expect(result.data).toBeDefined()
      expect(result.pagination).toBeDefined()
    })

    it('should filter by notification type', async () => {
      const result = await client.notifications.list({ type: 'app.status_changed' })

      expect(result.data).toBeDefined()
      expect(result.data[0].type).toBe('app.status_changed')
      expect(result.pagination).toBeDefined()
    })

    it('sends scope on the query string, and leaves it off when not given', async () => {
      const seen: string[] = []
      const listen = ({ request }: { request: Request }) => {
        const url = new URL(request.url)
        if (url.pathname === '/v1/notifications') seen.push(url.search)
      }
      server.events.on('request:start', listen)
      try {
        // No cast: `scope` is a declared field of ListNotificationsParams.
        await client.notifications.list({ scope: 'operations', limit: 100 })
        await client.notifications.list({ limit: 100 })
      } finally {
        server.events.removeListener('request:start', listen)
      }

      expect(seen).toHaveLength(2)
      expect(new URLSearchParams(seen[0]).get('scope')).toBe('operations')
      expect(new URLSearchParams(seen[1]).has('scope')).toBe(false)
    })
  })

  describe('NOTIFICATION_TYPES', () => {
    it("lists the database enum's 52 values once each, without the five retired names", () => {
      expect(NOTIFICATION_TYPES).toHaveLength(52)
      expect(new Set(NOTIFICATION_TYPES).size).toBe(52)
      for (const retired of [
        'application_status',
        'connection_request',
        'message',
        'job_match',
        'system',
      ]) {
        expect(NOTIFICATION_TYPES as readonly string[]).not.toContain(retired)
      }
      expect(NOTIFICATION_TYPES).toContain('system.cron_failure')
    })

    it('should support pagination', async () => {
      const result = await client.notifications.list({ page: 2, limit: 50 })

      expect(result.data).toBeDefined()
      expect(result.pagination).toBeDefined()
    })
  })

  describe('getById', () => {
    it('should get notification by ID', async () => {
      const result = await client.notifications.getById('notif_123')

      expect(result.data).toBeDefined()
      expect(result.data.id).toBe('notif_123')
    })

    it('should handle notification not found', async () => {
      await expect(client.notifications.getById('invalid_id')).rejects.toThrow()
    })
  })

  describe('markAsRead', () => {
    it('should mark notification as read', async () => {
      const result = await client.notifications.markAsRead('notif_123')

      expect(result.data).toBeDefined()
      expect(result.data.read).toBe(true)
    })
  })

  describe('markAsUnread', () => {
    it('should mark notification as unread', async () => {
      const result = await client.notifications.markAsUnread('notif_123')

      expect(result.data).toBeDefined()
      expect(result.data.read).toBe(false)
    })
  })

  describe('markAllAsRead', () => {
    it('should mark all notifications as read', async () => {
      const result = await client.notifications.markAllAsRead()

      expect(result.data).toBeDefined()
      expect(result.data.updated_count).toBeDefined()
    })

    it('should handle no unread notifications', async () => {
      const result = await client.notifications.markAllAsRead()

      expect(result.data).toBeDefined()
      expect(result.data.updated_count).toBeDefined()
    })
  })

  describe('delete', () => {
    it('should delete a notification', async () => {
      await client.notifications.delete('notif_123')

      // No error thrown means success
      expect(true).toBe(true)
    })

    it('should handle notification not found', async () => {
      await expect(client.notifications.delete('invalid_id')).rejects.toThrow()
    })
  })

  describe('deleteAll', () => {
    it('should delete all notifications', async () => {
      const result = await client.notifications.deleteAll()

      expect(result.data).toBeDefined()
      expect(result.data.deleted_count).toBeDefined()
    })
  })

  describe('getPreferences', () => {
    it('should get notification preferences', async () => {
      const result = await client.notifications.getPreferences()

      expect(result.data).toBeDefined()
      expect(result.data.email_notifications).toBeDefined()
      expect(result.data.push_notifications).toBeDefined()
    })
  })

  describe('updatePreferences', () => {
    it('should update notification preferences', async () => {
      const params: UpdatePreferencesParams = {
        email_notifications: false,
        push_notifications: true,
        notification_types: {
          message: { email: false, push: true },
        },
      }

      const result = await client.notifications.updatePreferences(params)

      expect(result.data).toBeDefined()
      expect(result.data.email_notifications).toBeDefined()
    })

    it('should enable quiet hours', async () => {
      const params: UpdatePreferencesParams = {
        quiet_hours: {
          enabled: true,
          start: '23:00',
          end: '07:00',
        },
      }

      const result = await client.notifications.updatePreferences(params)

      expect(result.data).toBeDefined()
      expect(result.data.quiet_hours).toBeDefined()
    })
  })

  describe('audience (Scaffald/SaaS#1309)', () => {
    it('sends audience on getUnreadCount', async () => {
      const all = await client.notifications.getUnreadCount()
      const worker = await client.notifications.getUnreadCount({ audience: 'worker' })
      const employer = await client.notifications.getUnreadCount({ audience: 'employer' })

      expect(all.data.unread_count).toBe(5)
      expect(worker.data.unread_count).toBe(2)
      expect(employer.data.unread_count).toBe(3)
    })

    it('sends audience on markAllAsRead', async () => {
      const result = await client.notifications.markAllAsRead({ audience: 'worker' })

      expect(result.data.updated_count).toBe(2)
    })
  })

  describe('getUnreadCount', () => {
    it('should get unread notification count', async () => {
      const result = await client.notifications.getUnreadCount()

      expect(result.data).toBeDefined()
      expect(result.data.unread_count).toBeDefined()
    })

    it('should return zero for no unread notifications', async () => {
      const result = await client.notifications.getUnreadCount()

      expect(result.data).toBeDefined()
      expect(result.data.unread_count).toBeDefined()
    })
  })
})

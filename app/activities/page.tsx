'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { format } from 'date-fns'

interface Activity {
  id: string
  type: string
  description: string
  createdAt: string
  user?: { name: string; email: string }
  trip?: { name: string }
  booking?: { bookingType: string }
}

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Using mock data for frontend-only demo
    import('@/lib/mock-data').then(({ mockActivities }) => {
      setActivities(mockActivities as any)
      setLoading(false)
    })
  }, [])

  const typeColors: Record<string, string> = {
    LEAD_CREATED: 'bg-blue-100 text-blue-800',
    LEAD_UPDATED: 'bg-blue-100 text-blue-800',
    TRIP_CREATED: 'bg-green-100 text-green-800',
    TRIP_UPDATED: 'bg-green-100 text-green-800',
    BOOKING_CREATED: 'bg-purple-100 text-purple-800',
    BOOKING_UPDATED: 'bg-purple-100 text-purple-800',
    SUPPLIER_CREATED: 'bg-yellow-100 text-yellow-800',
    SUPPLIER_UPDATED: 'bg-yellow-100 text-yellow-800',
    USER_LOGGED_IN: 'bg-gray-100 text-gray-800',
    USER_CREATED: 'bg-indigo-100 text-indigo-800',
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Activity Log</h1>
          <p className="mt-2 text-sm text-gray-600">
            Track all activities across departments for transparency
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="divide-y divide-gray-200">
              {activities.map((activity) => (
                <div key={activity.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <span
                          className={`inline-flex rounded-full px-2 text-xs font-semibold ${
                            typeColors[activity.type] || 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {activity.type.replace(/_/g, ' ')}
                        </span>
                        <p className="text-sm font-medium text-gray-900">
                          {activity.description}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                        {activity.user && (
                          <span>By: {activity.user.name || activity.user.email}</span>
                        )}
                        {activity.trip && (
                          <span>• Trip: {activity.trip.name}</span>
                        )}
                        {activity.booking && (
                          <span>• Booking: {activity.booking.bookingType}</span>
                        )}
                        <span>
                          • {format(new Date(activity.createdAt), 'MMM d, yyyy HH:mm')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}


'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useRouter } from 'next/navigation'
import { Plus, Search } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'

interface Trip {
  id: string
  name: string
  destination: string
  startDate: string
  endDate: string
  status: string
  budget?: number
  createdBy: { name: string }
  department?: { name: string }
  bookings: any[]
}

export default function TripsPage() {
  const router = useRouter()
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Using mock data for frontend-only demo
    import('@/lib/mock-data').then(({ mockTrips }) => {
      setTrips(mockTrips as any)
      setLoading(false)
    })
  }, [])

  const filteredTrips = trips.filter(
    (trip) =>
      trip.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const statusColors: Record<string, string> = {
    DRAFT: 'bg-gray-100 text-gray-800',
    PLANNING: 'bg-blue-100 text-blue-800',
    CONFIRMED: 'bg-green-100 text-green-800',
    IN_PROGRESS: 'bg-yellow-100 text-yellow-800',
    COMPLETED: 'bg-purple-100 text-purple-800',
    CANCELLED: 'bg-red-100 text-red-800',
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Trips</h1>
            <p className="mt-2 text-sm text-gray-600">
              Plan and manage trips
            </p>
          </div>
          <Link
            href="/trips/new"
            className="inline-flex items-center rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Trip
          </Link>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search trips..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full rounded-md border border-gray-300 bg-white py-2 pl-10 pr-3 text-sm placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTrips.map((trip) => (
              <div
                key={trip.id}
                onClick={() => router.push(`/trips/${trip.id}`)}
                className="cursor-pointer overflow-hidden rounded-lg bg-white shadow hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {trip.name}
                    </h3>
                    <span
                      className={`inline-flex rounded-full px-2 text-xs font-semibold ${
                        statusColors[trip.status] || 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {trip.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{trip.destination}</p>
                  <div className="space-y-2 text-sm text-gray-500">
                    <div>
                      {format(new Date(trip.startDate), 'MMM d, yyyy')} -{' '}
                      {format(new Date(trip.endDate), 'MMM d, yyyy')}
                    </div>
                    {trip.budget && (
                      <div>Budget: ${trip.budget.toLocaleString()}</div>
                    )}
                    <div>Bookings: {trip.bookings?.length || 0}</div>
                    <div>Created by: {trip.createdBy?.name}</div>
                    {trip.department && (
                      <div>Department: {trip.department.name}</div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}


'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import {
  Users,
  MapPin,
  Calendar,
  Building2,
  DollarSign,
  TrendingUp,
} from 'lucide-react'

interface DashboardStats {
  stats: {
    leads: {
      total: number
      active: number
      byStatus: Array<{ status: string; _count: number }>
    }
    trips: {
      total: number
      active: number
      byStatus: Array<{ status: string; _count: number }>
    }
    bookings: {
      total: number
      confirmed: number
      byType: Array<{ bookingType: string; _count: number; _sum: { amount: number } }>
    }
    suppliers: {
      total: number
    }
    revenue: {
      total: number
    }
  }
  recentActivities: any[]
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Using mock data for frontend-only demo
    import('@/lib/mock-data').then(({ mockDashboard }) => {
      setData(mockDashboard as any)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      </DashboardLayout>
    )
  }

  if (!data) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Failed to load dashboard data</div>
        </div>
      </DashboardLayout>
    )
  }

  const stats = [
    {
      name: 'Total Leads',
      value: data.stats.leads.total,
      change: `${data.stats.leads.active} active`,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Active Trips',
      value: data.stats.trips.active,
      change: `${data.stats.trips.total} total`,
      icon: MapPin,
      color: 'bg-green-500',
    },
    {
      name: 'Confirmed Bookings',
      value: data.stats.bookings.confirmed,
      change: `${data.stats.bookings.total} total`,
      icon: Calendar,
      color: 'bg-purple-500',
    },
    {
      name: 'Total Revenue',
      value: `$${data.stats.revenue.total.toLocaleString()}`,
      change: 'All time',
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
    {
      name: 'Suppliers',
      value: data.stats.suppliers.total,
      change: 'Active',
      icon: Building2,
      color: 'bg-indigo-500',
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-600">
            Overview of your travel management platform
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.name}
              className="overflow-hidden rounded-lg bg-white shadow"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className={`${stat.color} rounded-md p-3`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <TrendingUp className="mr-1 h-4 w-4" />
                    {stat.change}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Recent Activities
            </h2>
            <div className="space-y-3">
              {data.recentActivities.slice(0, 10).map((activity, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.description}</p>
                    <p className="text-xs text-gray-500">
                      {activity.user?.name || 'System'} •{' '}
                      {new Date(activity.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Leads by Status
            </h2>
            <div className="space-y-2">
              {data.stats.leads.byStatus.map((item) => (
                <div key={item.status} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{item.status}</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {item._count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}


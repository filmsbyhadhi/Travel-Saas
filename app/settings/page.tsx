'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { PLANS } from '@/lib/stripe'

export default function SettingsPage() {
  const [loading, setLoading] = useState(false)

  const handleSubscribe = async (plan: string) => {
    setLoading(true)
    // Mock subscription for frontend-only demo
    setTimeout(() => {
      alert(`Subscription to ${plan} plan initiated! (This is a demo)`)
      setLoading(false)
    }, 1000)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage your account and subscription
          </p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Subscription Plans
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {Object.entries(PLANS).map(([key, plan]) => (
              <div
                key={key}
                className="rounded-lg border border-gray-200 p-6"
              >
                <h3 className="text-xl font-semibold text-gray-900">
                  {plan.name}
                </h3>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-sm text-gray-500">/month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleSubscribe(key)}
                  disabled={loading}
                  className="mt-6 w-full rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50"
                >
                  {loading ? 'Processing...' : 'Subscribe'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}


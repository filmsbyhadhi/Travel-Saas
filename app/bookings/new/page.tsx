'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

interface FormData {
  clientName: string
  tripName: string
  tripStartDate: string
  tripEndDate: string
  bookingType: string
  amount: number
  currency: string
  status: string
  confirmationNumber?: string
  notes?: string
}

export default function NewBookingPage() {
  const router = useRouter()
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>()
  const [loading, setLoading] = useState(false)

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    // Mock submission for frontend-only demo
    setTimeout(() => {
      console.log('Booking created:', data)
      alert('Booking created successfully! (This is a demo)')
      router.push('/bookings')
      setLoading(false)
    }, 1000)
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Add New Booking</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-6 rounded-lg shadow">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Client Name *
            </label>
            <input
              {...register('clientName', { required: true })}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Enter client name"
            />
            {errors.clientName && (
              <p className="mt-1 text-sm text-red-600">Required</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Trip Name *
            </label>
            <input
              {...register('tripName', { required: true })}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Enter trip name"
            />
            {errors.tripName && (
              <p className="mt-1 text-sm text-red-600">Required</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Trip Start Date *
              </label>
              <input
                type="date"
                {...register('tripStartDate', { required: true })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
              {errors.tripStartDate && (
                <p className="mt-1 text-sm text-red-600">Required</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Trip End Date *
              </label>
              <input
                type="date"
                {...register('tripEndDate', { required: true })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
              {errors.tripEndDate && (
                <p className="mt-1 text-sm text-red-600">Required</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Booking Type *
              </label>
              <select
                {...register('bookingType', { required: true })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              >
                <option value="">Select type</option>
                <option value="FLIGHT">Flight</option>
                <option value="HOTEL">Hotel</option>
                <option value="CAR_RENTAL">Car Rental</option>
                <option value="ACTIVITY">Activity</option>
                <option value="RESTAURANT">Restaurant</option>
                <option value="OTHER">Other</option>
              </select>
              {errors.bookingType && (
                <p className="mt-1 text-sm text-red-600">Required</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Status *
              </label>
              <select
                {...register('status', { required: true })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              >
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="REFUNDED">Refunded</option>
              </select>
              {errors.status && (
                <p className="mt-1 text-sm text-red-600">Required</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Amount *
              </label>
              <input
                type="number"
                step="0.01"
                {...register('amount', { required: true, min: 0 })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                placeholder="0.00"
              />
              {errors.amount && (
                <p className="mt-1 text-sm text-red-600">Required</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Currency *
              </label>
              <select
                {...register('currency', { required: true })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="JPY">JPY</option>
              </select>
              {errors.currency && (
                <p className="mt-1 text-sm text-red-600">Required</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Confirmation Number
            </label>
            <input
              {...register('confirmationNumber')}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Optional"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Notes
            </label>
            <textarea
              {...register('notes')}
              rows={4}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Additional notes..."
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Booking'}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}


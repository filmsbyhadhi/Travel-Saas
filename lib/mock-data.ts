// Mock data for frontend-only demo

export const mockLeads = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-0100',
    status: 'QUALIFIED',
    source: 'Website',
    owner: { name: 'Admin User', email: 'admin@example.com' },
    department: { name: 'Sales' },
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '+1-555-0200',
    status: 'CONTACTED',
    source: 'Referral',
    owner: { name: 'Admin User', email: 'admin@example.com' },
    department: { name: 'Sales' },
    createdAt: new Date().toISOString(),
  },
]

export const mockTrips = [
  {
    id: '1',
    name: 'Paris Adventure',
    description: 'Weekend trip to Paris',
    destination: 'Paris, France',
    startDate: new Date('2024-06-01').toISOString(),
    endDate: new Date('2024-06-03').toISOString(),
    budget: 5000,
    status: 'PLANNING',
    createdBy: { name: 'Admin User', email: 'admin@example.com' },
    department: { name: 'Operations' },
    bookings: [
      { id: '1', bookingType: 'FLIGHT', status: 'CONFIRMED', amount: 1200 },
      { id: '2', bookingType: 'HOTEL', status: 'CONFIRMED', amount: 800 },
    ],
  },
  {
    id: '2',
    name: 'Tokyo Experience',
    description: 'Cultural tour of Tokyo',
    destination: 'Tokyo, Japan',
    startDate: new Date('2024-07-15').toISOString(),
    endDate: new Date('2024-07-22').toISOString(),
    budget: 8000,
    status: 'CONFIRMED',
    createdBy: { name: 'Admin User', email: 'admin@example.com' },
    department: { name: 'Operations' },
    bookings: [
      { id: '3', bookingType: 'FLIGHT', status: 'CONFIRMED', amount: 2000 },
    ],
  },
]

export const mockBookings = [
  {
    id: '1',
    bookingType: 'FLIGHT',
    status: 'CONFIRMED',
    amount: 1200,
    currency: 'USD',
    bookingDate: new Date().toISOString(),
    confirmationNumber: 'FL-12345',
    clientName: 'John Doe',
    trip: { 
      name: 'Paris Adventure', 
      destination: 'Paris, France',
      startDate: new Date('2024-06-01').toISOString(),
      endDate: new Date('2024-06-03').toISOString(),
    },
    supplier: { name: 'Best Airlines' },
    createdBy: { name: 'Admin User', email: 'admin@example.com' },
    department: { name: 'Operations' },
  },
  {
    id: '2',
    bookingType: 'HOTEL',
    status: 'CONFIRMED',
    amount: 800,
    currency: 'USD',
    bookingDate: new Date().toISOString(),
    confirmationNumber: 'HT-67890',
    clientName: 'John Doe',
    trip: { 
      name: 'Paris Adventure', 
      destination: 'Paris, France',
      startDate: new Date('2024-06-01').toISOString(),
      endDate: new Date('2024-06-03').toISOString(),
    },
    supplier: { name: 'Grand Hotel' },
    createdBy: { name: 'Admin User', email: 'admin@example.com' },
    department: { name: 'Operations' },
  },
  {
    id: '3',
    bookingType: 'FLIGHT',
    status: 'PENDING',
    amount: 2000,
    currency: 'USD',
    bookingDate: new Date().toISOString(),
    confirmationNumber: 'FL-54321',
    clientName: 'Jane Smith',
    trip: { 
      name: 'Tokyo Experience', 
      destination: 'Tokyo, Japan',
      startDate: new Date('2024-07-15').toISOString(),
      endDate: new Date('2024-07-22').toISOString(),
    },
    supplier: { name: 'Best Airlines' },
    createdBy: { name: 'Admin User', email: 'admin@example.com' },
    department: { name: 'Operations' },
  },
]

export const mockSuppliers = [
  {
    id: '1',
    name: 'Best Airlines',
    type: 'AIRLINE',
    email: 'contact@bestairlines.com',
    phone: '+1-555-0100',
    rating: 4.5,
    bookings: [{ id: '1' }, { id: '2' }],
  },
  {
    id: '2',
    name: 'Grand Hotel',
    type: 'HOTEL',
    email: 'reservations@grandhotel.com',
    phone: '+1-555-0200',
    rating: 4.8,
    bookings: [{ id: '3' }],
  },
]

export const mockActivities = [
  {
    id: '1',
    type: 'LEAD_CREATED',
    description: 'Lead John Doe created',
    createdAt: new Date().toISOString(),
    user: { name: 'Admin User', email: 'admin@example.com' },
  },
  {
    id: '2',
    type: 'TRIP_CREATED',
    description: 'Trip Paris Adventure created',
    createdAt: new Date().toISOString(),
    user: { name: 'Admin User', email: 'admin@example.com' },
    trip: { name: 'Paris Adventure' },
  },
  {
    id: '3',
    type: 'BOOKING_CREATED',
    description: 'Booking created for FLIGHT',
    createdAt: new Date().toISOString(),
    user: { name: 'Admin User', email: 'admin@example.com' },
    booking: { bookingType: 'FLIGHT' },
  },
]

export const mockDashboard = {
  stats: {
    leads: {
      total: 2,
      active: 2,
      byStatus: [
        { status: 'QUALIFIED', _count: 1 },
        { status: 'CONTACTED', _count: 1 },
      ],
    },
    trips: {
      total: 2,
      active: 2,
      byStatus: [
        { status: 'PLANNING', _count: 1 },
        { status: 'CONFIRMED', _count: 1 },
      ],
    },
    bookings: {
      total: 3,
      confirmed: 2,
      byType: [
        { bookingType: 'FLIGHT', _count: 2, _sum: { amount: 3200 } },
        { bookingType: 'HOTEL', _count: 1, _sum: { amount: 800 } },
      ],
    },
    suppliers: {
      total: 2,
    },
    revenue: {
      total: 2000,
    },
  },
  recentActivities: mockActivities,
}


import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create organization
  const organization = await prisma.organization.create({
    data: {
      name: 'Demo Travel Agency',
      slug: 'demo-travel-agency',
    },
  })

  console.log('Created organization:', organization.name)

  // Create departments
  const salesDept = await prisma.department.create({
    data: {
      name: 'Sales',
      organizationId: organization.id,
    },
  })

  const operationsDept = await prisma.department.create({
    data: {
      name: 'Operations',
      organizationId: organization.id,
    },
  })

  console.log('Created departments')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
      organizationId: organization.id,
      departmentId: salesDept.id,
    },
  })

  console.log('Created admin user:', admin.email)

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 10)
  const user = await prisma.user.create({
    data: {
      email: 'user@example.com',
      name: 'Regular User',
      password: userPassword,
      role: 'USER',
      organizationId: organization.id,
      departmentId: operationsDept.id,
    },
  })

  console.log('Created regular user:', user.email)

  // Create sample suppliers
  const supplier1 = await prisma.supplier.create({
    data: {
      name: 'Best Airlines',
      type: 'AIRLINE',
      email: 'contact@bestairlines.com',
      phone: '+1-555-0100',
      organizationId: organization.id,
      rating: 4.5,
    },
  })

  const supplier2 = await prisma.supplier.create({
    data: {
      name: 'Grand Hotel',
      type: 'HOTEL',
      email: 'reservations@grandhotel.com',
      phone: '+1-555-0200',
      organizationId: organization.id,
      rating: 4.8,
    },
  })

  console.log('Created suppliers')

  // Create sample lead
  const lead = await prisma.lead.create({
    data: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1-555-0300',
      status: 'QUALIFIED',
      source: 'Website',
      organizationId: organization.id,
      ownerId: admin.id,
      departmentId: salesDept.id,
    },
  })

  console.log('Created sample lead')

  // Create sample trip
  const trip = await prisma.trip.create({
    data: {
      name: 'Paris Adventure',
      description: 'Weekend trip to Paris',
      destination: 'Paris, France',
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-06-03'),
      budget: 5000,
      status: 'PLANNING',
      organizationId: organization.id,
      leadId: lead.id,
      createdById: admin.id,
      departmentId: operationsDept.id,
    },
  })

  console.log('Created sample trip')

  // Create sample booking
  await prisma.booking.create({
    data: {
      tripId: trip.id,
      supplierId: supplier1.id,
      bookingType: 'FLIGHT',
      status: 'CONFIRMED',
      amount: 1200,
      currency: 'USD',
      bookingDate: new Date(),
      confirmationNumber: 'FL-12345',
      organizationId: organization.id,
      createdById: admin.id,
      departmentId: operationsDept.id,
    },
  })

  console.log('Created sample booking')

  console.log('Seeding completed!')
  console.log('\nLogin credentials:')
  console.log('Admin: admin@example.com / admin123')
  console.log('User: user@example.com / user123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


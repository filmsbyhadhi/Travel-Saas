'use client'

export function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <h2 className="text-lg font-semibold text-gray-900">
            Welcome back, Demo User
          </h2>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500">
            ADMIN
          </span>
        </div>
      </div>
    </header>
  )
}


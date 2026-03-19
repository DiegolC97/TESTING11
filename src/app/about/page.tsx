import Link from 'next/link'

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold mb-6">About TESTEST</h1>
        <p className="text-lg text-gray-600 mb-6">
          This is a production-ready Next.js boilerplate with TypeScript and Tailwind CSS.
          It includes best practices for modern web development.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}

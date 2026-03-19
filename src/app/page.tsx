import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            TESTEST
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
          
          <div className="flex gap-4 justify-center mb-12">
            <Link
              href="/about"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Started
            </Link>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
            >
              Documentation
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors bg-white">
              <h2 className="text-2xl font-semibold mb-2">Next.js 14</h2>
              <p className="text-gray-600">
                React framework with App Router, Server Components, and optimized performance.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors bg-white">
              <h2 className="text-2xl font-semibold mb-2">TypeScript</h2>
              <p className="text-gray-600">
                Type-safe development with enhanced IDE support and better code quality.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors bg-white">
              <h2 className="text-2xl font-semibold mb-2">Tailwind CSS</h2>
              <p className="text-gray-600">
                Utility-first CSS framework for rapid and responsive UI development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

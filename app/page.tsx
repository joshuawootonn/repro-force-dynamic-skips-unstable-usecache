import Link from "next/link";

export default function Home() {
  // Generate array of id numbers 0-9
  const idNumbers = Array.from({ length: 10 }, (_, i) => i);

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Next.js Caching Behavior Test</h1>

      <p className="mb-8 text-gray-600">
        This reproduction demonstrates different caching behaviors in Next.js
        with unstable_cache and force-dynamic. Each page type has 10 independent
        instances (IDs 0-9) with separate cache keys.
      </p>

      <div className="space-y-8">
        {/* Normal Server Component */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">
            Normal Server Component
          </h2>
          <p className="text-gray-600 mb-4">
            Standard server component that renders date/time with no caching.
            Each ID is independent.
          </p>
          <div className="flex flex-wrap gap-2">
            {idNumbers.map((id) => (
              <Link
                key={id}
                href={`/normal/${id}`}
                className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                Normal {id}
              </Link>
            ))}
          </div>
        </div>

        {/* Unstable Cache */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Unstable Cache</h2>
          <p className="text-gray-600 mb-4">
            Uses unstable_cache to cache the Date value for 10 seconds. Each ID
            has independent cache.
          </p>
          <div className="flex flex-wrap gap-2">
            {idNumbers.map((id) => (
              <Link
                key={id}
                href={`/unstable-cache/${id}`}
                className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
              >
                Cache {id}
              </Link>
            ))}
          </div>
        </div>

        {/* Force Dynamic + Unstable Cache */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">
            Force Dynamic + Unstable Cache
          </h2>
          <p className="text-gray-600 mb-4">
            Forces dynamic rendering while using unstable_cache for time value.
            Each ID has independent cache.
          </p>
          <div className="flex flex-wrap gap-2">
            {idNumbers.map((id) => (
              <Link
                key={id}
                href={`/force-dynamic/${id}`}
                className="px-3 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors"
              >
                Dynamic {id}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

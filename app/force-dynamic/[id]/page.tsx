import { unstable_cache } from "next/cache";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface Props {
  params: { id: string };
}

export default async function ForceDynamicPage({ params }: Props) {
  const { id } = params;

  // Create a cache function specific to this ID
  const getCachedTimeWithForceDynamic = unstable_cache(
    async () => {
      console.log(
        `getCachedTimeWithForceDynamic in force-dynamic for ID: ${id}`
      );
      return new Date().toISOString();
    },
    [`force-dynamic-cached-time-${id}`], // Different cache key for each ID
    {
      revalidate: 10, // Cache for 10 seconds
    }
  );

  const cachedTime = await getCachedTimeWithForceDynamic();
  const currentTime = new Date();
  const currentTimeISO = currentTime.toISOString();
  const cachedDate = new Date(cachedTime);
  const ageMs = currentTime.getTime() - cachedDate.getTime();
  const ageSeconds = Math.floor(ageMs / 1000);

  // Generate array of id numbers 0-9 for navigation
  const idNumbers = Array.from({ length: 10 }, (_, i) => i);

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">
        Force Dynamic + Unstable Cache (ID: {id})
      </h1>
      <p className="mb-4">
        This page forces dynamic rendering and uses unstable_cache to cache the
        Date value for 10 seconds. Each ID has its own independent cache.
      </p>
      <div className="bg-gray-100 p-4 rounded border">
        <p className="font-mono text-lg">Cached Time: {cachedTime}</p>
        <p className="font-mono text-lg">Current Time: {currentTimeISO}</p>
        <p className="text-sm text-gray-600 mt-2">
          Cache age: {ageSeconds} seconds old (revalidates every 10 seconds
          despite force-dynamic)
        </p>
      </div>

      {/* Navigation between different IDs */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3">Switch ID:</h3>
        <div className="flex flex-wrap gap-2">
          {idNumbers.map((num) => (
            <Link
              key={num}
              href={`/force-dynamic/${num}`}
              className={`px-3 py-1 rounded border ${
                num.toString() === id
                  ? "bg-orange-600 text-white border-orange-600"
                  : "bg-white text-orange-600 border-orange-600 hover:bg-orange-50"
              }`}
            >
              {num}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <Link href="/" className="text-blue-600 hover:text-blue-800 underline">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

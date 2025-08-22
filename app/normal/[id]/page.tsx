import Link from "next/link";

interface Props {
  params: { id: string };
}

export default function NormalPage({ params }: Props) {
  const { id } = params;
  const currentTime = new Date();
  const currentTimeISO = currentTime.toISOString();

  // Generate array of id numbers 0-9 for navigation
  const idNumbers = Array.from({ length: 10 }, (_, i) => i);

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">
        Normal Server Component (ID: {id})
      </h1>
      <p className="mb-4">
        This page renders the current time in a standard server component
        without any caching. Each ID is a separate instance.
      </p>
      <div className="bg-gray-100 p-4 rounded border">
        <p className="font-mono text-lg">Current Time: {currentTimeISO}</p>
        <p className="text-sm text-gray-600 mt-2">
          Generated fresh on each request (no caching)
        </p>
      </div>

      {/* Navigation between different IDs */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3">Switch ID:</h3>
        <div className="flex flex-wrap gap-2">
          {idNumbers.map((num) => (
            <Link
              key={num}
              href={`/normal/${num}`}
              className={`px-3 py-1 rounded border ${
                num.toString() === id
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-blue-600 border-blue-600 hover:bg-blue-50"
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

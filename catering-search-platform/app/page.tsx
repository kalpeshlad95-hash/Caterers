import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex justify-center items-center">
      <div className="text-center">

        <h1 className="text-5xl font-bold mb-5">
          Hello World
        </h1>

        <Link
          href="/caterers"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Explore Caterers
        </Link>

      </div>
    </main>
  );
}
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-6">
        Chess Platform
      </h1>

      <p className="text-xl mb-10">
        Welcome to the ultimate chess website.
      </p>

      <div className="grid grid-cols-3 gap-6">

        <a href="/players">
  <div className="bg-gray-900 p-6 rounded-2xl hover:bg-gray-800 transition cursor-pointer">
    <h2 className="text-2xl font-bold mb-2">
      Players
    </h2>

    <p>
      View all chess players.
    </p>
  </div>
</a>

  <a href="/tournaments">
  <div className="bg-gray-900 p-6 rounded-2xl hover:bg-gray-800 transition cursor-pointer">
    <h2 className="text-2xl font-bold mb-2">
      Tournaments
    </h2>

    <p>
      View ongoing tournaments.
    </p>
  </div>
</a>
        <div className="bg-gray-900 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-2">
            Match Results
          </h2>

          <p>
            Check all chess match results.
          </p>
        </div>

      </div>

    </main>
  );
}
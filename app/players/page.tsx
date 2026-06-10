export default function PlayersPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        Chess Players
      </h1>

      <div className="bg-gray-900 p-6 rounded-2xl mb-4">
        <a href="/player/magnus-carlsen">
  <h2 className="text-2xl font-bold hover:text-blue-400">
    Magnus Carlsen
  </h2>
</a>
        <p>FIDE ID: 1503014</p>
        <p>Country: Norway</p>
        <p>Rating: 2830</p>
      </div>

      <div className="bg-gray-900 p-6 rounded-2xl mb-4">
        <h2 className="text-2xl font-bold">
          Hikaru Nakamura
        </h2>

        <p>FIDE ID: 2016192</p>
        <p>Country: USA</p>
        <p>Rating: 2800</p>
      </div>

    </main>
  );
}

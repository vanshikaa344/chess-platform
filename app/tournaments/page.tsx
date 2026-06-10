export default function TournamentsPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-8">
        Chess Tournaments
      </h1>

      <div className="bg-gray-900 p-6 rounded-2xl mb-4">
        <h2 className="text-2xl font-bold">
          Norway Chess 2026
        </h2>

        <p>Location: Norway</p>
        <p>Status: Ongoing</p>
      </div>

      <div className="bg-gray-900 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold">
          Tata Steel Chess
        </h2>

        <p>Location: Netherlands</p>
        <p>Status: Upcoming</p>
      </div>
    </main>
  );
}

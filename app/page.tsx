export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-white">
          RoadUNI
        </h1>

        <p className="text-slate-400 text-lg">
          Your personal development platform.
        </p>

        <button className="bg-white text-black px-6 py-3 rounded-xl font-medium">
          Get Started
        </button>
      </div>
    </main>
  )
}
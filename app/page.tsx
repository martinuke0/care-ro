export default function Home() {
  return (
    <div className="min-h-screen bg-green-50">
      <header className="bg-green-700 text-white p-6">
        <h1 className="text-3xl font-bold">CareRO</h1>
        <p>Îngrijire la domiciliu de încredere pentru seniori</p>
      </header>
      <main className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Îngrijitori disponibili</h2>
        <div className="grid gap-4">
          {['Maria Popescu', 'Elena Ionescu', 'Andrei Vasile'].map(name => (
            <div key={name} className="bg-white p-4 rounded shadow border">
              <h3 className="font-bold">{name}</h3>
              <p>Experiență 5+ ani • Verificat • București</p>
              <p className="text-sm text-gray-600">Vizite zilnice, cumpărături, acompaniere medic</p>
              <button className="mt-2 bg-green-700 text-white px-4 py-2 rounded">Rezervă</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

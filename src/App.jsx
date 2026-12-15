import { useState, useEffect } from 'react'

const sampleUsers = [
  { id: 1, name: 'Amina', age: 24, county: 'Nairobi', bio: 'Love hiking and Sheng vibes. Looking for someone genuine.', interests: ['Music', 'Travel', 'Food'], photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
  { id: 2, name: 'Brian', age: 28, county: 'Mombasa', bio: 'Coastal life, beach lover. Professional mode.', interests: ['Sports', 'Business'], photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' },
  { id: 3, name: 'Faith', age: 22, county: 'Kisumu', bio: 'Student mode. Church and fun.', interests: ['Reading', 'Dancing'], photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400' },
  { id: 4, name: 'Kevin', age: 30, county: 'Kiambu', bio: 'Tech guy, loves chai and stories.', interests: ['Tech', 'Movies'], photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400' },
]

function App() {
  const [user, setUser] = useState(null)
  const [location, setLocation] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [matches, setMatches] = useState([])
  const [view, setView] = useState('login')
  const [filterCounty, setFilterCounty] = useState('All')

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setLocation({ lat: -1.286389, lng: 36.817223 }) // Nairobi fallback
      )
    }
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    const form = e.target
    setUser({ name: form.name.value, age: form.age.value, county: form.county.value })
    setView('swipe')
  }

  const swipe = (liked) => {
    if (liked && currentIndex < sampleUsers.length) {
      setMatches([...matches, sampleUsers[currentIndex]])
    }
    setCurrentIndex(currentIndex + 1)
  }

  const filteredUsers = sampleUsers.filter(u => filterCounty === 'All' || u.county === filterCounty)

  if (view === 'login') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 to-blue-500 p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-center text-green-700 mb-2">Jirani Swipe</h1>
          <p className="text-center text-gray-600 mb-6">Connect with nearby Kenyans</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input name="name" placeholder="Your Name" className="w-full p-3 border rounded-lg" required />
            <input name="age" type="number" placeholder="Age" className="w-full p-3 border rounded-lg" required />
            <select name="county" className="w-full p-3 border rounded-lg">
              <option>Nairobi</option><option>Mombasa</option><option>Kisumu</option><option>Kiambu</option><option>Nakuru</option>
            </select>
            <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg font-semibold hover:bg-green-700">Join / Login</button>
          </form>
          <p className="text-xs text-center mt-4 text-gray-500">Location-based matching • M-Pesa ready • Sheng vibes</p>
        </div>
      </div>
    )
  }

  const currentUser = filteredUsers[currentIndex]

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-green-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Jirani Swipe Kenya</h1>
        <div className="flex gap-4">
          <button onClick={() => setView('matches')} className="underline">Matches ({matches.length})</button>
          <button onClick={() => setView('profile')}>Profile</button>
        </div>
      </header>

      {location && <p className="text-center text-sm text-gray-600 p-2">Your location: {location.lat.toFixed(2)}, {location.lng.toFixed(2)} (Nairobi area)</p>}

      <div className="p-4 max-w-md mx-auto">
        <select value={filterCounty} onChange={(e) => setFilterCounty(e.target.value)} className="mb-4 p-2 border rounded">
          <option>All</option><option>Nairobi</option><option>Mombasa</option><option>Kisumu</option><option>Kiambu</option>
        </select>

        {currentUser ? (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img src={currentUser.photo} alt={currentUser.name} className="w-full h-80 object-cover" />
            <div className="p-4">
              <h2 className="text-2xl font-bold">{currentUser.name}, {currentUser.age}</h2>
              <p className="text-green-600">{currentUser.county}</p>
              <p className="mt-2 text-gray-700">{currentUser.bio}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {currentUser.interests.map(i => <span key={i} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">{i}</span>)}
              </div>
              <div className="flex justify-around mt-6">
                <button onClick={() => swipe(false)} className="bg-red-500 text-white px-8 py-3 rounded-full text-xl">✕</button>
                <button onClick={() => swipe(true)} className="bg-green-500 text-white px-8 py-3 rounded-full text-xl">♥</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center p-8 bg-white rounded-2xl">
            <p className="text-xl">No more nearby matches for now!</p>
            <p className="text-gray-600">Try changing filters or check back later.</p>
          </div>
        )}
      </div>

      {view === 'matches' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl max-w-sm">
            <h2 className="text-xl font-bold mb-4">Your Matches</h2>
            {matches.map(m => <p key={m.id}>{m.name} from {m.county}</p>)}
            <button onClick={() => setView('swipe')} className="mt-4 bg-green-600 text-white p-2 rounded">Back</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
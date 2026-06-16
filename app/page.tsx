import Link from 'next/link'
import { Image as ImageIcon, BookOpen, Heart, Share2, Bell, Moon } from 'lucide-react'

export default function MemoryLaneHome() {
  const familyAlbums = [
    { id: 1, name: 'Summer 2023', count: 45, cover: 'bg-gradient-to-br from-amber-400 to-orange-500' },
    { id: 2, name: 'Grandchildren', count: 28, cover: 'bg-gradient-to-br from-pink-400 to-rose-500' },
    { id: 3, name: 'Family Reunion', count: 62, cover: 'bg-gradient-to-br from-emerald-400 to-green-600' },
  ]

  const memoryCards = [
    { id: 1, title: 'Your Wedding Day', date: 'June 15, 1978', bg: 'bg-rose-100 dark:bg-rose-900/20' },
    { id: 2, title: 'First Birthday', date: 'March 12, 2005', bg: 'bg-blue-100 dark:bg-blue-900/20' },
    { id: 3, title: 'Christmas 2022', date: 'December 25, 2022', bg: 'bg-green-100 dark:bg-green-900/20' },
  ]

  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000]">
      <header className="bg-white dark:bg-[#1C1C1E] shadow-sm p-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#34C759] flex items-center justify-center">
              <ImageIcon className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#000000] dark:text-[#FFFFFF]">MemoryLane</h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">Preserve Memories</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"><Moon className="text-[#34C759]" size={20} /></button>
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"><Share2 className="text-[#34C759]" size={20} /></button>
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"><Bell className="text-[#34C759]" size={20} /></button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-6">
        <section className="bg-gradient-to-r from-[#34C759] to-[#20B26D] rounded-2xl shadow-sm p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
          <p className="text-white/90 mb-4">Memories to revisit and new ones to create.</p>
          <button className="bg-white text-[#34C759] px-6 py-2 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            + Add New Memory
          </button>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#000000] dark:text-[#FFFFFF]">Family Albums</h3>
            <Link href="#" className="text-[#34C759] text-sm font-medium">View All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {familyAlbums.map((album) => (
              <div key={album.id} className="bg-white dark:bg-[#1C1C1E] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer">
                <div className={`relative h-32 ${album.cover} flex items-center justify-center`}>
                  <div className="text-white text-4xl font-bold opacity-30">{album.count}</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="font-semibold">{album.name}</h4>
                    <p className="text-sm opacity-90">{album.count} photos</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#000000] dark:text-[#FFFFFF]">Daily Memory Card</h3>
            <BookOpen className="text-[#34C759]" size={20} />
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-6 border-2 border-amber-200 dark:border-amber-800">
            <div className="text-4xl mb-2">📸</div>
            <h4 className="text-lg font-semibold mb-2 text-[#000000] dark:text-[#FFFFFF]">Today's Memory</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              "The best things and best people don't hang around for long. They just touch us and then they leave."
            </p>
            <button className="bg-[#34C759] hover:bg-[#20B26D] text-white px-6 py-2 rounded-xl font-medium transition-colors">
              Read Story
            </button>
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#000000] dark:text-[#FFFFFF]">Recent Memories</h3>
            <Link href="#" className="text-[#34C759] text-sm font-medium">View All</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {memoryCards.map((memory) => (
              <div key={memory.id} className={`rounded-2xl p-4 text-center ${memory.bg}`}>
                <div className="text-3xl mb-2">📷</div>
                <h4 className="text-sm font-semibold text-[#000000] dark:text-[#FFFFFF] mb-1">{memory.title}</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">{memory.date}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#000000] dark:text-[#FFFFFF]">Voice Memories</h3>
            <Link href="#" className="text-[#34C759] text-sm font-medium">View All</Link>
          </div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <Heart className="text-purple-600 dark:text-purple-400" size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[#000000] dark:text-[#FFFFFF]">Voice Message {i}</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">2 min {i * 15} sec • 2 days ago</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-purple-600 dark:bg-purple-400"></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold mb-4 text-[#000000] dark:text-[#FFFFFF]">Birthday Reminders</h3>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-yellow-200 dark:bg-yellow-800 flex items-center justify-center">
                  <span className="text-lg">🎂</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[#000000] dark:text-[#FFFFFF]">Sarah's Birthday</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">In {i * 3} days</p>
                </div>
                <button className="bg-yellow-500 text-white px-4 py-1 rounded-lg text-xs font-medium">Remind</button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
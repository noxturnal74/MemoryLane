'use client'

import { useState } from 'react'
import { Image as ImageIcon, BookOpen, Heart, Share2, Bell, Sparkles, Play, Pause, Disc, Info, UserCheck, Trash2 } from 'lucide-react'

interface Memory {
  id: number
  title: string
  date: string
  description: string
  imageUrl: string
  category: string
  likes: number
}

export default function MemoryLaneHome() {
  const [demoActive, setDemoActive] = useState(true)
  const [playingAudio, setPlayingAudio] = useState<number | null>(null)
  
  const [memories, setMemories] = useState<Memory[]>([
    {
      id: 1,
      title: 'Our Golden Wedding Anniversary',
      date: 'June 15, 2024',
      description: 'Celebrating 50 wonderful years together with family, grandchildren, and friends. A day filled with laughter, tears of joy, and vintage music.',
      imageUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80',
      category: 'Anniversary',
      likes: 12
    },
    {
      id: 2,
      title: 'Teaching Leo to Ride a Bicycle',
      date: 'March 12, 2025',
      description: 'Leo finally rode without training wheels today! His proud smile when he realized he was doing it on his own was absolutely priceless.',
      imageUrl: 'https://images.unsplash.com/photo-1544033527-b192daee1f5b?w=800&auto=format&fit=crop&q=80',
      category: 'Grandkids',
      likes: 8
    }
  ])

  const [newTitle, setNewTitle] = useState('')
  const [newDesc, setNewDesc] = useState('')

  const handleLike = (id: number) => {
    setMemories(prev => prev.map(m => m.id === id ? { ...m, likes: m.likes + 1 } : m))
  }

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    
    const newMem: Memory = {
      id: Date.now(),
      title: newTitle,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      description: newDesc || 'No details provided.',
      imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop&q=80', // Default placeholder
      category: 'New Entry',
      likes: 0
    }

    setMemories([newMem, ...memories])
    setNewTitle('')
    setNewDesc('')
  }

  const toggleAudio = (id: number) => {
    if (playingAudio === id) {
      setPlayingAudio(null)
    } else {
      setPlayingAudio(id)
    }
  }

  const loadDemoProfile = () => {
    setDemoActive(true)
    setMemories([
      {
        id: 1,
        title: 'Our Golden Wedding Anniversary',
        date: 'June 15, 2024',
        description: 'Celebrating 50 wonderful years together with family, grandchildren, and friends. A day filled with laughter, tears of joy, and vintage music.',
        imageUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80',
        category: 'Anniversary',
        likes: 12
      },
      {
        id: 2,
        title: 'Teaching Leo to Ride a Bicycle',
        date: 'March 12, 2025',
        description: 'Leo finally rode without training wheels today! His proud smile when he realized he was doing it on his own was absolutely priceless.',
        imageUrl: 'https://images.unsplash.com/photo-1544033527-b192daee1f5b?w=800&auto=format&fit=crop&q=80',
        category: 'Grandkids',
        likes: 8
      },
      {
        id: 3,
        title: 'Family Summer Cabin Retreat',
        date: 'August 8, 2023',
        description: 'Gathered at the Lake Tahoe cabin. Sunset dinner by the lake, roasting marshmallows, and sharing old childhood stories around the fire pit.',
        imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&auto=format&fit=crop&q=80',
        category: 'Family Trip',
        likes: 15
      }
    ])
  }

  const clearMemories = () => {
    setDemoActive(false)
    setMemories([])
  }

  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000] text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-[#1C1C1E] border-b border-gray-200/50 dark:border-gray-800/50 p-4 sticky top-0 z-10 backdrop-blur-md bg-white/80 dark:bg-[#1C1C1E]/80">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#34C759] to-[#20B26D] flex items-center justify-center shadow-lg shadow-green-500/10">
              <ImageIcon className="text-white" size={26} />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-[#000000] dark:text-[#FFFFFF]">MemoryLane</h1>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Digital Photo Album</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={demoActive ? clearMemories : loadDemoProfile}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold transition-all ${
                demoActive 
                  ? 'bg-[#34C759] text-white border-transparent shadow-md' 
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
              }`}
            >
              <UserCheck size={16} />
              <span>{demoActive ? 'Demo Mode: Active' : 'Load Demo Account'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Welcome Section */}
        <section className="bg-gradient-to-r from-[#34C759] to-[#20B26D] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight">Preserve Your Beautiful Memories</h2>
            <p className="text-white/90 max-w-xl text-base leading-relaxed">
              Capture stories, save family albums, record audio descriptions, and cherish milestones safely in your digital diary.
            </p>
          </div>
          <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center pr-6 pointer-events-none">
            <ImageIcon size={200} />
          </div>
        </section>

        {/* Demo Account Control Details */}
        <section className="bg-[#E5E5EA]/40 dark:bg-gray-900/40 p-4 rounded-2xl flex items-start gap-3 border border-gray-200/50 dark:border-gray-800/50">
          <Info className="text-[#34C759] shrink-0 mt-0.5" size={20} />
          <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            <span className="font-bold text-[#34C759] uppercase block mb-0.5">Quick Guide</span>
            {demoActive 
              ? 'Currently viewing the Demo Account loaded with mock family data, high-resolution memory photos, and audio logs. Toggle to clear data and test manual creation.'
              : 'Manual view. Use the form below to add your own memory cards, or click "Load Demo Account" above to instantly pre-populate the dashboard.'
            }
          </div>
        </section>

        {/* Add Memory Form */}
        <section className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800/80">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-[#000000] dark:text-[#FFFFFF]">
            <Sparkles className="text-amber-500" size={20} /> Create a New Memory Card
          </h3>
          <form onSubmit={handleAddMemory} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                placeholder="Memory Title (e.g. Wedding Day, Graduation)"
                className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#34C759]"
                required
              />
              <input
                type="text"
                placeholder="Category (e.g. Family, Travel, Birthday)"
                className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#34C759]"
              />
            </div>
            <textarea
              value={newDesc}
              onChange={e => setNewDesc(e.target.value)}
              placeholder="Describe this beautiful moment..."
              rows={3}
              className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#34C759] resize-none"
            />
            <button type="submit" className="w-full bg-[#34C759] hover:bg-[#20B26D] text-white font-bold py-4 rounded-xl transition-all shadow-md shadow-green-500/10">
              Save Memory Card
            </button>
          </form>
        </section>

        {/* Memory Timeline List */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-[#000000] dark:text-[#FFFFFF]">Your Memories Timeline</h3>
            {memories.length > 0 && (
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-white dark:bg-[#1C1C1E] px-3 py-1 rounded-full border border-gray-200/50 dark:border-gray-800">
                {memories.length} cards total
              </span>
            )}
          </div>

          {memories.length === 0 ? (
            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-12 text-center border border-dashed border-gray-300 dark:border-gray-800">
              <div className="text-5xl mb-3">??</div>
              <h4 className="text-lg font-bold text-gray-700 dark:text-gray-300">No memories recorded yet</h4>
              <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">Click "Load Demo Account" at the top to see sample records, or create one yourself using the form above!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {memories.map(m => (
                <div key={m.id} className="bg-white dark:bg-[#1C1C1E] rounded-3xl overflow-hidden shadow-md border border-gray-100 dark:border-gray-850 flex flex-col group hover:shadow-xl transition-all">
                  {/* Image container */}
                  <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                    <img 
                      src={m.imageUrl} 
                      alt={m.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-white/90 dark:bg-black/90 backdrop-blur-sm text-[#34C759] font-bold text-xs px-3 py-1.5 rounded-full shadow-sm">
                      {m.category}
                    </span>
                  </div>
                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-gray-400 dark:text-gray-500">{m.date}</div>
                      <h4 className="text-xl font-bold text-black dark:text-white leading-tight">{m.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{m.description}</p>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-800/80">
                      <button 
                        onClick={() => handleLike(m.id)}
                        className="flex items-center gap-1.5 text-xs font-bold text-[#FF2D55] hover:scale-105 transition-transform"
                      >
                        <Heart className="fill-current" size={16} />
                        <span>{m.likes} Likes</span>
                      </button>
                      
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Audio Logs / Voice Memories */}
        <section className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800/80">
          <h3 className="text-lg font-bold mb-4 text-[#000000] dark:text-[#FFFFFF]">Voice Memories Log</h3>
          <div className="space-y-3">
            {[
              { id: 1, name: "Grandpa's Story of 1978", duration: '2 min 45 sec', date: 'Yesterday' },
              { id: 2, name: 'Lullaby for Leo', duration: '1 min 30 sec', date: '3 days ago' }
            ].map(voice => (
              <div key={voice.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/80 rounded-2xl border border-gray-100 dark:border-transparent">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => toggleAudio(voice.id)}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                      playingAudio === voice.id 
                        ? 'bg-[#FF9500] text-white shadow-lg shadow-orange-500/20' 
                        : 'bg-green-100 dark:bg-green-950/30 text-[#34C759]'
                    }`}
                  >
                    {playingAudio === voice.id ? <Pause size={18} /> : <Play className="ml-0.5" size={18} />}
                  </button>
                  <div>
                    <h4 className="font-extrabold text-sm text-black dark:text-white">{voice.name}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{voice.duration} ? {voice.date}</p>
                  </div>
                </div>
                {playingAudio === voice.id && (
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FF9500] animate-pulse">
                    <Disc className="animate-spin" size={14} /> Playing...
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

import { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import CarModelCard from './components/catalog/CarModelCard'
import CatalogView from './components/catalog/CatalogView'
import Breadcrumbs from './components/layout/Breadcrumbs'
import ModelSelectionModal from './components/catalog/ModelSelectionModal'

function App() {
    const [theme, setTheme] = useState('light')
    const [view, setView] = useState('models')
    const [data, setData] = useState([
        { name: 'Astra', url: 'https://opelback.onrender.com/api/models', image: 'https://img.7zap.com/images/oem/models/astra.webp' },
        { name: 'Insignia', url: 'https://opelback.onrender.com/api/models', image: 'https://img.7zap.com/images/oem/models/insignia.webp' },
        { name: 'Corsa', url: 'https://opelback.onrender.com/api/models', image: 'https://img.7zap.com/images/oem/models/corsa.webp' },
        { name: 'Mokka', url: 'https://opelback.onrender.com/api/models', image: 'https://img.7zap.com/images/oem/models/mokka.webp' },
        { name: 'Zafira', url: 'https://opelback.onrender.com/api/models', image: 'https://img.7zap.com/images/oem/models/zafira.webp' },
        { name: 'Grandland', url: 'https://opelback.onrender.com/api/models', image: 'https://img.7zap.com/images/oem/models/grandland.webp' }
    ])
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState('')
    const [vin, setVin] = useState('')
    const [vinError, setVinError] = useState('')
    const [selectedModel, setSelectedModel] = useState(null)
    const [history, setHistory] = useState([{ name: 'Catalog', view: 'models', url: 'https://opelback.onrender.com/api/models' }])

    useEffect(() => {
        // Handle theme class on body
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
            document.body.style.backgroundColor = '#0b0f1a'
        } else {
            document.documentElement.classList.remove('dark')
            document.body.style.backgroundColor = '#ffffff'
        }
    }, [theme])

    useEffect(() => {
        fetchData('https://opelback.onrender.com/api/models', 'models')
    }, [])

    const fetchData = async (url, viewType) => {
        setLoading(true)
        try {
            const apiUrl = url.startsWith('/') ? `https://opelback.onrender.com${url}` : (viewType === 'categories' ? `https://opelback.onrender.com/api/catalog?url=${encodeURIComponent(url)}` : `https://opelback.onrender.com/api/parts?url=${encodeURIComponent(url)}`)
            const response = await axios.get(apiUrl)
            setData(response.data)
            setView(viewType)
            setSearch('')
        } catch (error) {
            console.error(`Error fetching ${viewType}:`, error)
        } finally {
            setLoading(false)
        }
    }

    const handleVinSearch = async (e) => {
        e.preventDefault()
        if (vin.length !== 17) {
            setVinError('Please enter a valid 17-digit VIN number')
            return
        }
        setVinError('')
        setLoading(true)
        try {
            const response = await axios.post('https://opelback.onrender.com/api/vin-lookup', { vin })
            if (response.data.found) {
                const item = { name: response.data.name, url: response.data.url }
                const newHistory = [...history, { name: 'VIN Search Result', url: response.data.url, view: 'categories' }]
                setHistory(newHistory)
                fetchData(response.data.url, 'categories')
                setVin('')
            } else {
                setVinError(response.data.message || 'Vehicle not found')
            }
        } catch (error) {
            setVinError('Failed to decode VIN. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light')

    const handleSelect = (item) => {
        if (view === 'models') {
            setSelectedModel(item)
            return
        }
        const nextView = view === 'categories' ? 'parts' : 'parts'
        const newHistory = [...history, { name: item.name, url: item.url, view: nextView }]
        setHistory(newHistory)
        fetchData(item.url, nextView)
    }

    const handleSpecSelect = (spec) => {
        const nextView = 'categories'
        const specName = `${selectedModel.name} (${spec.year} ${spec.engine})`
        const newHistory = [...history, { name: specName, url: spec.url, view: nextView }]
        setHistory(newHistory)
        fetchData(spec.url, nextView)
        setSelectedModel(null)
    }

    const handleNavigate = (index) => {
        if (index === history.length - 1) return
        const target = history[index]
        const newHistory = history.slice(0, index + 1)
        setHistory(newHistory)
        fetchData(target.url, target.view)
    }

    const filteredData = useMemo(() =>
        data.filter(item => (item.name || '').toLowerCase().includes(search.toLowerCase())),
        [data, search]
    )

    const isDark = theme === 'dark'

    return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0b0f1a] text-slate-300' : 'bg-slate-50 text-slate-900'}`}>
            {/* Minimalist Navbar */}
            <nav className={`border-b sticky top-0 z-50 px-8 h-20 flex items-center justify-between transition-colors ${isDark ? 'bg-[#0f172a]/80 border-slate-800 backdrop-blur-md' : 'bg-white border-slate-100'
                }`}>
                <div
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => handleNavigate(0)}
                >
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black italic shadow-blue-500/20 shadow-xl group-hover:scale-105 transition-all">
                        O
                    </div>
                    <span className={`font-black tracking-tighter text-2xl uppercase italic transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Opel<span className="text-blue-600 not-italic">Core</span>
                    </span>
                </div>

                <div className="flex-1 max-w-2xl mx-12">
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder={`Filter ${view === 'models' ? 'vehicles' : view}...`}
                            className={`w-full border-transparent rounded-2xl px-12 py-3.5 text-sm transition-all font-bold placeholder:text-slate-400 border ${isDark ? 'bg-slate-800/50 text-white focus:bg-slate-800' : 'bg-slate-100/80 text-slate-800 focus:bg-white'
                                }`}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <svg className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        className={`p-3 rounded-xl border transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-white'
                            }`}
                    >
                        {isDark ? (
                            <svg className="w-5 h-5" style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" /></svg>
                        ) : (
                            <svg className="w-5 h-5" style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                        )}
                    </button>
                    <div className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border transition-colors ${isDark ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'
                        }`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest">Live Services</span>
                    </div>
                </div>
            </nav>

            <main className="max-w-[1800px] mx-auto px-8 py-10">
                {/* VIN Search Hero */}
                {view === 'models' && (
                    <div className={`mb-12 p-10 rounded-3xl border transition-all ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white shadow-sm border-slate-100'
                        }`}>
                        <div className="max-w-xl">
                            <h2 className={`text-3xl font-black mb-4 uppercase italic tracking-tighter ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                Precision <span className="text-blue-600">VIN</span> Decoder
                            </h2>
                            <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed">
                                Enter your 17-digit Vehicle Identification Number to locate specialized OEM components and technical schematics for your specific vehicle configuration.
                            </p>
                            <form onSubmit={handleVinSearch} className="flex gap-4">
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        placeholder="Enter 17-digit VIN..."
                                        maxLength={17}
                                        className={`w-full border-2 rounded-2xl px-6 py-4 text-base font-black tracking-widest focus:ring-4 focus:ring-blue-500/10 transition-all ${isDark
                                            ? 'bg-slate-800 border-slate-700 text-white focus:border-blue-500/50'
                                            : 'bg-slate-50 border-slate-100 text-slate-900 focus:border-blue-500/30'
                                            } uppercase`}
                                        value={vin}
                                        onChange={(e) => setVin(e.target.value)}
                                    />
                                    {vinError && <p className="absolute -bottom-6 left-2 text-[10px] font-bold text-red-500 uppercase">{vinError}</p>}
                                </div>
                                <button
                                    type="submit"
                                    className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all uppercase text-sm tracking-widest"
                                >
                                    Decode
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                <div className="mb-10 flex items-center justify-between">
                    <Breadcrumbs paths={history} onNavigate={handleNavigate} />
                    <div className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${isDark ? 'text-slate-600' : 'text-slate-300'}`}>
                        Opel OEM Integration / v{new Date().getFullYear()}
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center h-[50vh] gap-6">
                        <div className="relative">
                            <div className="w-16 h-16 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center font-black text-blue-600 text-xs">O</div>
                        </div>
                        <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Synchronizing Data</p>
                    </div>
                ) : (
                    <CatalogView
                        view={view}
                        data={data}
                        loading={loading}
                        onSelect={handleSelect}
                        filteredData={filteredData}
                        isDark={isDark}
                    />
                )}


            </main>

            <footer className={`border-t py-16 px-8 mt-20 transition-colors ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'}`}>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex flex-col items-center md:items-start gap-3">
                        <div className={`font-black tracking-tighter text-xl uppercase italic ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            Opel<span className="text-blue-600 not-italic">Core</span>
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest max-w-xs leading-relaxed opacity-60">
                            Global OEM Component Distribution Network. Internal access only.
                        </p>
                    </div>
                    <div className="flex gap-12 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                        <div className="flex flex-col gap-4">
                            <span className={isDark ? 'text-white' : 'text-slate-800'}>Resources</span>
                            <a href="#" className="hover:text-blue-600 transition-colors">Documentation</a>
                            <a href="#" className="hover:text-blue-600 transition-colors">Safety Protocols</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App

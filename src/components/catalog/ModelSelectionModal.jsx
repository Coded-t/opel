import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Filter, ChevronRight, Calendar, Cpu, Settings } from 'lucide-react'
import axios from 'axios'

const ModelSelectionModal = ({ model, onClose, onSelect, isDark }) => {
    const [specs, setSpecs] = useState([])
    const [loading, setLoading] = useState(true)
    const [filters, setFilters] = useState({ year: 'All', engine: 'All', transmission: 'All' })

    useEffect(() => {
        const fetchSpecs = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/specs?url=${encodeURIComponent(model.url)}`)
                setSpecs(response.data)
            } catch (error) {
                console.error('Failed to fetch specs:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchSpecs()
    }, [model.url])

    const uniqueYears = ['All', ...new Set(specs.map(s => s.year))].sort()
    const uniqueEngines = ['All', ...new Set(specs.map(s => s.engine))].sort()
    const uniqueTransmissions = ['All', ...new Set(specs.map(s => s.transmission))].sort()

    const filteredSpecs = specs.filter(s =>
        (filters.year === 'All' || s.year === filters.year) &&
        (filters.engine === 'All' || s.engine === filters.engine) &&
        (filters.transmission === 'All' || s.transmission === filters.transmission)
    )

    const glassStyle = isDark
        ? "bg-slate-900/80 backdrop-blur-xl border border-slate-700/50"
        : "bg-white/80 backdrop-blur-xl border border-slate-200/50"

    const cardStyle = isDark
        ? "bg-slate-800/50 border border-slate-700/30 hover:bg-slate-700/50"
        : "bg-slate-50 border border-slate-200 hover:bg-white hover:shadow-lg"

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className={`${glassStyle} w-full max-w-6xl h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl`}
            >
                {/* Header */}
                <div className="p-6 border-b border-slate-200/20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center">
                            <Cpu className="text-brand" size={24} />
                        </div>
                        <div>
                            <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                {model.name} Specifications
                            </h2>
                            <p className="text-sm opacity-60">Select your vehicle configuration</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-slate-200/20 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 flex overflow-hidden">
                    {/* Sidebar Filters */}
                    <div className={`w-64 p-6 border-r ${isDark ? 'border-slate-700/50' : 'border-slate-200'} overflow-y-auto`}>
                        <div className="flex items-center gap-2 mb-6 text-brand font-semibold">
                            <Filter size={18} />
                            <span>Filters</span>
                        </div>

                        {/* Year Filter */}
                        <div className="mb-6">
                            <label className="text-xs uppercase tracking-wider opacity-50 block mb-2 font-bold">Year</label>
                            <select
                                value={filters.year}
                                onChange={(e) => setFilters({ ...filters, year: e.target.value })}
                                className={`w-full p-2 rounded-lg ${isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'} border border-slate-200/20 outline-none focus:ring-2 ring-brand/50`}
                            >
                                {uniqueYears.map(y => <option key={y} value={y}>{y}</option>)}
                            </select>
                        </div>

                        {/* Engine Filter */}
                        <div className="mb-6">
                            <label className="text-xs uppercase tracking-wider opacity-50 block mb-2 font-bold">Engine</label>
                            <select
                                value={filters.engine}
                                onChange={(e) => setFilters({ ...filters, engine: e.target.value })}
                                className={`w-full p-2 rounded-lg ${isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'} border border-slate-200/20 outline-none focus:ring-2 ring-brand/50`}
                            >
                                {uniqueEngines.map(e => <option key={e} value={e}>{e}</option>)}
                            </select>
                        </div>

                        {/* Transmission Filter */}
                        <div className="mb-6">
                            <label className="text-xs uppercase tracking-wider opacity-50 block mb-2 font-bold">Transmission</label>
                            <select
                                value={filters.transmission}
                                onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}
                                className={`w-full p-2 rounded-lg ${isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'} border border-slate-200/20 outline-none focus:ring-2 ring-brand/50`}
                            >
                                {uniqueTransmissions.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Main List */}
                    <div className="flex-1 p-6 overflow-y-auto">
                        {loading ? (
                            <div className="h-full flex flex-col items-center justify-center gap-4">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full"
                                />
                                <p className="opacity-50">Loading configurations...</p>
                            </div>
                        ) : filteredSpecs.length > 0 ? (
                            <div className="grid gap-3">
                                <div className="grid grid-cols-4 px-4 py-2 opacity-50 text-xs font-bold uppercase tracking-widest">
                                    <span>Year</span>
                                    <span>Engine</span>
                                    <span>Transmission</span>
                                    <span className="text-right">Action</span>
                                </div>
                                {filteredSpecs.map((spec, idx) => (
                                    <motion.button
                                        key={idx}
                                        onClick={() => onSelect(spec)}
                                        whileHover={{ x: 5 }}
                                        className={`${cardStyle} grid grid-cols-4 items-center p-4 rounded-2xl transition-all text-left`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className="text-brand opacity-60" />
                                            <span className="font-semibold">{spec.year}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Cpu size={16} className="text-brand opacity-60" />
                                            <span className="text-sm truncate pr-2">{spec.engine}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Settings size={16} className="text-brand opacity-60" />
                                            <span className="text-sm truncate pr-2">{spec.transmission}</span>
                                        </div>
                                        <div className="flex justify-end">
                                            <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                                                <ChevronRight size={18} />
                                            </div>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center opacity-40">
                                <Filter size={48} className="mb-4" />
                                <p>No configurations match your filters</p>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default ModelSelectionModal 

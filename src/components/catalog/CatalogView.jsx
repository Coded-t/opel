import { motion, AnimatePresence } from 'framer-motion'
import CarModelCard from './CarModelCard'
import CategoryCard from './CategoryCard'
import PartRow from '../parts/PartRow'

const CatalogView = ({ view, data, loading, onSelect, filteredData, isDark }) => {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={view}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
            >
                {view === 'models' && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4 sm:gap-6">
                        {filteredData.map((model, idx) => (
                            <CarModelCard
                                key={model.url}
                                model={model}
                                index={idx}
                                onClick={onSelect}
                                isDark={isDark}
                            />
                        ))}
                    </div>
                )}

                {view === 'categories' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {filteredData.map((category, idx) => (
                            <motion.div
                                key={category.url}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.02 }}
                                onClick={() => onSelect(category)}
                                className={`group p-5 rounded-2xl shadow-sm hover:shadow-md border flex items-center justify-between cursor-pointer transition-all ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-100'
                                    }`}
                            >
                                <span className={`text-sm font-bold tracking-tight ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                    {category.name}
                                </span>
                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-50 text-slate-400'
                                    } group-hover:bg-blue-600 group-hover:text-white`}>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {view === 'parts' && (
                    <div className={`rounded-2xl shadow-sm border overflow-hidden ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
                        }`}>
                        <table className="w-full text-left">
                            <thead className={`border-b text-[10px] font-black uppercase tracking-widest ${isDark ? 'bg-slate-800/50 border-slate-800 text-slate-500' : 'bg-slate-50 border-slate-100 text-slate-500'
                                }`}>
                                <tr>
                                    <th className="py-5 px-8 w-20 text-center">#</th>
                                    <th className="py-5 px-8">Component Entity</th>
                                    <th className="py-5 px-8">OEM Reference</th>
                                    <th className="py-5 px-8 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className={`divide-y ${isDark ? 'divide-slate-800' : 'divide-slate-50'}`}>
                                {filteredData.map((part, idx) => (
                                    <PartRow key={idx} part={part} index={idx} isDark={isDark} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
    )
}

export default CatalogView

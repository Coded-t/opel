import { motion } from 'framer-motion'

const CategoryCard = ({ category, index, active, onClick }) => (
    <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: index * 0.03 }}
        onClick={() => onClick(category)}
        className={`group flex items-center px-4 py-3 rounded-xl border transition-all cursor-pointer mb-2 ${active
                ? 'bg-blue-600/20 border-blue-500/50 text-white shadow-lg shadow-blue-500/10'
                : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
            }`}
    >
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${active ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700'
            }`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
        </div>
        <span className="ml-3 text-sm font-bold tracking-tight uppercase group-hover:translate-x-1 transition-transform">
            {category.name}
        </span>
    </motion.div>
)

export default CategoryCard

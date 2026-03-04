import { motion } from 'framer-motion'

const Breadcrumbs = ({ paths, onNavigate }) => (
    <nav className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
        {paths.map((path, idx) => (
            <div key={idx} className="flex items-center gap-2 whitespace-nowrap">
                {idx > 0 && (
                    <svg className="w-3 h-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                    </svg>
                )}
                <button
                    onClick={() => onNavigate(idx)}
                    className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all px-2 py-1 rounded-md hover:bg-white hover:shadow-sm ${idx === paths.length - 1
                            ? 'text-slate-800'
                            : 'text-slate-400 hover:text-blue-600'
                        }`}
                >
                    {path.name}
                </button>
            </div>
        ))}
    </nav>
)

export default Breadcrumbs

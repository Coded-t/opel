import { motion } from 'framer-motion'

const PartRow = ({ part, index, isDark }) => (
    <motion.tr
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: index * 0.01 }}
        className={`group transition-colors border-b last:border-0 ${isDark ? 'hover:bg-slate-800/50 border-slate-800' : 'hover:bg-slate-50 border-slate-50'
            }`}
    >
        <td className={`py-4 px-8 font-mono text-xs tabular-nums ${isDark ? 'text-slate-600' : 'text-slate-300'}`}>
            {(index + 1).toString().padStart(3, '0')}
        </td>
        <td className="py-4 px-8">
            <span className={`text-sm font-bold tracking-tight group-hover:text-blue-600 transition-colors ${isDark ? 'text-slate-300' : 'text-slate-800'
                }`}>
                {part.name}
            </span>
        </td>
        <td className="py-4 px-8">
            <span className={`inline-flex items-center px-2 py-1 rounded text-[11px] font-bold font-mono tracking-tight group-hover:text-blue-400 transition-colors ${isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-500'
                }`}>
                {part.number || 'OEM-REF-PENDING'}
            </span>
        </td>
        <td className="py-4 px-8 text-right">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black text-blue-500 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.3)]"></span>
                In Database
            </span>
        </td>
    </motion.tr>
)

export default PartRow

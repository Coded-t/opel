import { motion } from 'framer-motion'

const CarModelCard = ({ model, index, onClick }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, delay: index * 0.01 }}
        onClick={() => onClick(model)}
        className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-200 cursor-pointer border border-slate-50 flex flex-col items-center text-center"
    >
        <div className="aspect-[16/10] w-full mb-2 flex items-center justify-center p-2">
            {model.image ? (
                <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
            ) : (
                <div className="w-full h-full bg-slate-50 flex items-center justify-center rounded-xl">
                    <svg className="w-8 h-8 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            )}
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
            {model.name}
        </h3>
    </motion.div>
)

export default CarModelCard

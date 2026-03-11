import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const stats = [
  { value: '4.8★', label: 'Calificación Google' },
  { value: '100%', label: 'Clientes Satisfechos' },
  { value: 'Rápido', label: 'Respuesta en cotizaciones' },
  { value: 'Premium', label: 'Calidad garantizada' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#C9A84C] py-6 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #1A1A1A 0, #1A1A1A 1px, transparent 0, transparent 50%)',
          backgroundSize: '12px 12px',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <span className="font-heading text-[#1A1A1A] text-2xl md:text-3xl font-bold">
                {stat.value}
              </span>
              <span className="font-body text-[#2C2C2C] text-xs tracking-wider uppercase mt-1">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

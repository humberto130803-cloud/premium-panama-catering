import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const values = [
  { icon: '✦', label: 'Puntualidad', desc: 'Cumplimos con cada compromiso puntualmente.' },
  { icon: '✦', label: 'Calidad', desc: 'Ingredientes frescos y preparación impecable.' },
  { icon: '✦', label: 'Presentación', desc: 'Cada plato es una obra de arte culinaria.' },
  { icon: '✦', label: 'Atención', desc: 'Servicio personalizado para cada evento.' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#1A1A1A] relative overflow-hidden">
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #C9A84C 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={siteConfig.images.about}
                alt="Premium Panama Catering — Experiencia gastronómica"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent" />
            </div>
            {/* Gold frame accent */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#C9A84C]/30 -z-10" />
            {/* Rating badge */}
            <div className="absolute bottom-6 left-6 bg-[#1A1A1A]/90 backdrop-blur-sm border border-[#C9A84C]/40 px-6 py-4">
              <p className="font-heading text-[#C9A84C] text-3xl font-bold">4.8</p>
              <div className="flex gap-0.5 my-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#C9A84C] text-sm">★</span>
                ))}
              </div>
              <p className="font-body text-[#B0A898] text-xs tracking-wider uppercase">Google Reviews</p>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="font-body text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">
              Quiénes Somos
            </p>
            <h2 className="font-heading text-[#F5F0E8] text-3xl md:text-4xl font-semibold mb-6 leading-tight">
              Gastronomía de Lujo<br />
              <span className="text-[#C9A84C]">para Cada Ocasión</span>
            </h2>
            <div className="gold-divider mb-8" style={{ margin: '0 0 2rem 0' }} />

            <p className="font-body text-[#B0A898] text-base leading-relaxed mb-6">
              En <strong className="text-[#F5F0E8]">Premium Panama Catering</strong> nos dedicamos a transformar cada evento en una experiencia gastronómica excepcional. Con pasión por la cocina y compromiso con la excelencia, creamos menús a medida que deleitan a sus invitados.
            </p>
            <p className="font-body text-[#B0A898] text-base leading-relaxed mb-10">
              Ubicados en el corazón de <strong className="text-[#F5F0E8]">Ciudad de Panamá</strong>, atendemos desde reuniones corporativas íntimas hasta celebraciones sociales de gran escala. Nuestra promesa: puntualidad, limpieza impecable y sabores que perduran en la memoria.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((v, i) => (
                <motion.div
                  key={v.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex gap-3 items-start"
                >
                  <span className="text-[#C9A84C] text-xs mt-1 flex-shrink-0">{v.icon}</span>
                  <div>
                    <p className="font-heading text-[#F5F0E8] text-sm font-semibold">{v.label}</p>
                    <p className="font-body text-[#B0A898] text-xs mt-0.5 leading-relaxed">{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="inline-block mt-10 font-heading text-xs tracking-[0.2em] uppercase px-8 py-4 border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300"
            >
              Contactar Ahora
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

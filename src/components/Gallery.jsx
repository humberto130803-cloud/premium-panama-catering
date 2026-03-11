import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const galleryLabels = [
  'Gastronomía de Autor',
  'Eventos Corporativos',
  'Presentación Premium',
  'Cocina Artesanal',
  'Celebraciones Sociales',
  'Sabores Únicos',
]

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">
            Nuestra Pasión
          </p>
          <h2 className="font-heading text-[#F5F0E8] text-3xl md:text-5xl font-semibold mb-6">
            Galería <span className="text-[#C9A84C]">Culinaria</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {siteConfig.images.gallery.map((img, i) => (
            <motion.div
              key={img}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative overflow-hidden ${
                i === 0 || i === 4 ? 'md:row-span-2' : ''
              }`}
              style={{ aspectRatio: i === 0 || i === 4 ? '4/5' : '4/3' }}
            >
              <img
                src={img}
                alt={galleryLabels[i]}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/60 transition-all duration-500" />
              <div className="absolute inset-0 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div>
                  <div className="w-8 h-0.5 bg-[#C9A84C] mb-2" />
                  <p className="font-heading text-[#F5F0E8] text-sm font-semibold tracking-wider">
                    {galleryLabels[i]}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

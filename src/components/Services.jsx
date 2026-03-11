import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import {
  MdOutlineRestaurant,
  MdCorporateFare,
  MdTableRestaurant,
  MdLocalOffer,
} from 'react-icons/md'
import { GiPartyPopper, GiMeal } from 'react-icons/gi'

const iconMap = {
  GiChefToque: MdOutlineRestaurant,
  MdCorporateFare,
  GiPartyPopper,
  MdTableRestaurant,
  GiMeal,
  MdLocalOffer,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url(${siteConfig.images.servicesBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 -z-10 bg-[#1A1A1A]/92" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">
            Lo Que Ofrecemos
          </p>
          <h2 className="font-heading text-[#F5F0E8] text-3xl md:text-5xl font-semibold mb-6">
            Nuestros <span className="text-[#C9A84C]">Servicios</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || MdOutlineRestaurant
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-[#2C2C2C]/80 backdrop-blur-sm border border-[#C9A84C]/20 p-8 hover:border-[#C9A84C]/60 transition-all duration-500 hover:-translate-y-1"
              >
                {/* Gold top accent */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="w-12 h-12 flex items-center justify-center border border-[#C9A84C]/40 mb-6 group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C]/10 transition-all duration-300">
                  <Icon className="text-[#C9A84C] text-xl" />
                </div>

                <h3 className="font-heading text-[#F5F0E8] text-lg font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-[#B0A898] text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { MdLocationOn, MdPhone, MdAccessTime } from 'react-icons/md'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#2C2C2C]">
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
            Encuéntrenos
          </p>
          <h2 className="font-heading text-[#F5F0E8] text-3xl md:text-5xl font-semibold mb-6">
            Ubicación y <span className="text-[#C9A84C]">Contacto</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Address */}
            <div className="flex gap-5 mb-8 p-6 border border-[#C9A84C]/20 bg-[#1A1A1A]/50">
              <div className="w-12 h-12 flex items-center justify-center border border-[#C9A84C]/40 flex-shrink-0">
                <MdLocationOn className="text-[#C9A84C] text-xl" />
              </div>
              <div>
                <p className="font-heading text-[#F5F0E8] text-sm font-semibold tracking-wider mb-1">
                  Dirección
                </p>
                <p className="font-body text-[#B0A898] text-sm leading-relaxed">
                  {siteConfig.address}
                </p>
                <a
                  href="https://www.google.com/maps/search/Premium+Panama+Catering+Av+3+B+Sur+Panama"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-[#C9A84C] text-xs tracking-wider hover:underline mt-1 block"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-5 mb-8 p-6 border border-[#C9A84C]/20 bg-[#1A1A1A]/50">
              <div className="w-12 h-12 flex items-center justify-center border border-[#C9A84C]/40 flex-shrink-0">
                <MdPhone className="text-[#C9A84C] text-xl" />
              </div>
              <div>
                <p className="font-heading text-[#F5F0E8] text-sm font-semibold tracking-wider mb-1">
                  Teléfono
                </p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="font-body text-[#B0A898] text-sm hover:text-[#C9A84C] transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-5 p-6 border border-[#C9A84C]/20 bg-[#1A1A1A]/50">
              <div className="w-12 h-12 flex items-center justify-center border border-[#C9A84C]/40 flex-shrink-0">
                <MdAccessTime className="text-[#C9A84C] text-xl" />
              </div>
              <div className="flex-1">
                <p className="font-heading text-[#F5F0E8] text-sm font-semibold tracking-wider mb-3">
                  Horario
                </p>
                <div className="flex flex-col gap-2">
                  {siteConfig.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <span className="font-body text-[#B0A898] text-xs">{h.day}</span>
                      <span className="font-body text-[#F5F0E8] text-xs">{h.time}</span>
                    </div>
                  ))}
                </div>
                <p className="font-body text-[#B0A898] text-xs mt-3 italic">
                  * Para horario actualizado, contáctenos por WhatsApp
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="border border-[#C9A84C]/20 overflow-hidden" style={{ aspectRatio: '1' }}>
              <iframe
                title="Ubicación Premium Panama Catering"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.6!2d-79.534!3d8.994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPremium+Panama+Catering!5e0!3m2!1ses!2spa!4v1710000000000!5m2!1ses!2spa"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 w-full h-full border border-[#C9A84C]/20 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdCheck } from 'react-icons/md'

export default function Packages() {
  return (
    <section id="paquetes" className="py-24 bg-[#1A1A1A]">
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
            Diseñados para Usted
          </p>
          <h2 className="font-heading text-[#F5F0E8] text-3xl md:text-5xl font-semibold mb-6">
            Paquetes <span className="text-[#C9A84C]">Especiales</span>
          </h2>
          <div className="gold-divider" />
          <p className="font-body text-[#B0A898] text-base mt-8 max-w-2xl mx-auto">
            Cada paquete se adapta a las necesidades de su evento. Contáctenos para recibir una cotización personalizada sin costo.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {siteConfig.packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col ${
                pkg.featured
                  ? 'border-2 border-[#C9A84C] bg-[#2C2C2C]'
                  : 'border border-[#C9A84C]/25 bg-[#2C2C2C]/60'
              }`}
            >
              {pkg.featured && (
                <div className="bg-[#C9A84C] text-center py-2">
                  <span className="font-heading text-[#1A1A1A] text-xs tracking-[0.3em] uppercase font-semibold">
                    Más Popular
                  </span>
                </div>
              )}

              <div className="p-8 flex flex-col flex-1">
                <h3 className="font-heading text-[#F5F0E8] text-xl font-semibold mb-2">
                  {pkg.name}
                </h3>
                <p className="font-body text-[#C9A84C] text-xs tracking-wider uppercase mb-6">
                  {pkg.ideal}
                </p>

                <div className="w-full h-px bg-[#C9A84C]/25 mb-6" />

                <ul className="flex flex-col gap-3 flex-1">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <MdCheck className="text-[#C9A84C] text-base mt-0.5 flex-shrink-0" />
                      <span className="font-body text-[#B0A898] text-sm">{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 block text-center font-heading text-xs tracking-[0.2em] uppercase py-4 transition-all duration-300 ${
                    pkg.featured
                      ? 'bg-[#C9A84C] text-[#1A1A1A] hover:bg-[#E8C96A]'
                      : 'border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#1A1A1A]'
                  }`}
                >
                  {pkg.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center font-body text-[#B0A898] text-sm mt-8"
        >
          * Los precios varían según menú, número de invitados y fecha del evento.
        </motion.p>
      </div>
    </section>
  )
}

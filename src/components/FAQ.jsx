import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="border-b border-[#C9A84C]/20"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="font-heading text-[#F5F0E8] text-sm md:text-base font-medium group-hover:text-[#C9A84C] transition-colors pr-4">
          {faq.q}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] transition-transform duration-300 ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="font-body text-[#B0A898] text-sm leading-relaxed pb-6">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-24 bg-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">
            Resolvemos sus Dudas
          </p>
          <h2 className="font-heading text-[#F5F0E8] text-3xl md:text-5xl font-semibold mb-6">
            Preguntas <span className="text-[#C9A84C]">Frecuentes</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* FAQ List */}
        <div>
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={item.q} faq={item} index={i} />
          ))}
        </div>

        {/* CTA below FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="font-body text-[#B0A898] text-sm mb-4">
            ¿Tiene más preguntas? Contáctenos directamente.
          </p>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-heading text-xs tracking-[0.2em] uppercase px-8 py-4 border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300"
          >
            Escribirnos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}

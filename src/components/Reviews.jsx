import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section className="py-24 bg-[#1A1A1A] relative overflow-hidden">
      {/* Decorative quote mark */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 font-heading text-[20rem] text-[#C9A84C]/5 leading-none select-none pointer-events-none">
        "
      </div>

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
            Lo Que Dicen
          </p>
          <h2 className="font-heading text-[#F5F0E8] text-3xl md:text-5xl font-semibold mb-6">
            Reseñas de <span className="text-[#C9A84C]">Nuestros Clientes</span>
          </h2>
          <div className="gold-divider" />

          {/* Overall rating */}
          <div className="mt-8 flex flex-col items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[#C9A84C] text-2xl">★</span>
              ))}
            </div>
            <p className="font-heading text-[#F5F0E8] text-5xl font-bold">
              {siteConfig.rating}
            </p>
            <p className="font-body text-[#B0A898] text-sm tracking-wider uppercase">
              Calificación en Google
            </p>
          </div>
        </motion.div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-[#2C2C2C] border border-[#C9A84C]/20 p-8"
            >
              {/* Gold accent line */}
              <div className="w-8 h-0.5 bg-[#C9A84C] mb-6" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <span key={j} className="text-[#C9A84C] text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="font-body text-[#F5F0E8] text-base italic leading-relaxed mb-6">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center">
                  <span className="font-heading text-[#C9A84C] text-sm font-semibold">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-heading text-[#F5F0E8] text-sm font-semibold">{review.name}</p>
                  <p className="font-body text-[#B0A898] text-xs tracking-wider">Cliente verificado</p>
                </div>
              </div>

              {/* Google badge */}
              <div className="absolute top-6 right-6 text-[#B0A898]/40 text-xs font-heading tracking-wider">
                Google
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center font-body text-[#B0A898] text-sm mt-8"
        >
          Únase a nuestros clientes satisfechos — contáctenos hoy
        </motion.p>
      </div>
    </section>
  )
}

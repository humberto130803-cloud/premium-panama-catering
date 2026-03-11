import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  const bgRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="inicio"
      className="relative flex items-center justify-center overflow-hidden isolate"
      style={{ height: '100dvh', WebkitTransform: 'translateZ(0)' }}
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-[20%] -bottom-[20%] will-change-transform"
        style={{
          backgroundImage: `url(${siteConfig.images.hero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Layered Overlays */}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#1A1A1A]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />

      {/* Gold corner accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[#C9A84C]/50 hidden md:block" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-[#C9A84C]/50 hidden md:block" />
      <div className="absolute bottom-16 left-8 w-16 h-16 border-b-2 border-l-2 border-[#C9A84C]/50 hidden md:block" />
      <div className="absolute bottom-16 right-8 w-16 h-16 border-b-2 border-r-2 border-[#C9A84C]/50 hidden md:block" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-body text-[#C9A84C] text-xs md:text-sm tracking-[0.4em] uppercase mb-6"
        >
          ✦ Servicio de Catering de Lujo en Panamá ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-heading text-[#F5F0E8] text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-2"
        >
          Premium Panama
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="font-heading text-[#C9A84C] text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-8"
        >
          Catering
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="gold-divider mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-body text-[#B0A898] text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
        >
          Excelencia gastronómica para sus eventos corporativos, bodas y celebraciones especiales en Panamá.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading text-sm tracking-[0.2em] uppercase px-8 py-4 bg-[#C9A84C] text-[#1A1A1A] font-semibold hover:bg-[#E8C96A] transition-all duration-300 shadow-lg shadow-[#C9A84C]/20"
          >
            Solicitar Cotización
          </a>
          <a
            href="#servicios"
            className="font-heading text-sm tracking-[0.2em] uppercase px-8 py-4 border border-[#F5F0E8]/40 text-[#F5F0E8] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
          >
            Nuestros Servicios
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <p className="font-body text-[#B0A898] text-xs tracking-[0.3em] uppercase">Descubrir</p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 bg-gradient-to-b from-[#C9A84C] to-transparent"
        />
      </motion.div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Paquetes', href: '#paquetes' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-[#C9A84C]/15">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpg"
                alt="Premium Panama Catering"
                className="w-10 h-10 rounded-full object-cover border border-[#C9A84C]/40"
              />
              <div>
                <p className="font-heading text-[#C9A84C] text-sm font-semibold tracking-widest uppercase">
                  Premium Panama
                </p>
                <p className="font-body text-[#B0A898] text-xs tracking-[0.2em] uppercase">Catering</p>
              </div>
            </div>
            <p className="font-body text-[#B0A898] text-sm leading-relaxed mt-4">
              Excelencia gastronómica para sus eventos especiales en Panamá. Calidad, puntualidad y sabores que perduran.
            </p>
            <div className="w-12 h-0.5 bg-[#C9A84C]/50 mt-6" />
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-heading text-[#F5F0E8] text-sm font-semibold tracking-widest uppercase mb-6">
              Navegación
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-[#B0A898] text-sm hover:text-[#C9A84C] transition-colors tracking-wide flex items-center gap-2"
                  >
                    <span className="text-[#C9A84C]/40 text-xs">✦</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-heading text-[#F5F0E8] text-sm font-semibold tracking-widest uppercase mb-6">
              Contacto
            </h4>
            <div className="flex flex-col gap-4">
              <div>
                <p className="font-body text-[#C9A84C] text-xs tracking-wider uppercase mb-1">Dirección</p>
                <p className="font-body text-[#B0A898] text-sm">{siteConfig.address}</p>
              </div>
              <div>
                <p className="font-body text-[#C9A84C] text-xs tracking-wider uppercase mb-1">Teléfono</p>
                <a href={`tel:${siteConfig.phone}`} className="font-body text-[#B0A898] text-sm hover:text-[#C9A84C] transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div>
                <p className="font-body text-[#C9A84C] text-xs tracking-wider uppercase mb-1">Horario confirmado</p>
                <p className="font-body text-[#B0A898] text-sm">Miércoles: 8:00 a.m. – 5:00 p.m.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#C9A84C]/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-[#B0A898]/60 text-xs text-center">
            © {new Date().getFullYear()} Premium Panama Catering. Todos los derechos reservados.
          </p>
          <a
            href="https://axiomsais.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[#B0A898]/50 text-xs hover:text-[#C9A84C] transition-colors"
          >
            Desarrollado por Axiom Software & AI Solutions
          </a>
        </div>
      </div>
    </footer>
  )
}

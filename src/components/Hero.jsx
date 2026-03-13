import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const HERO_IMG = '/img/612807244_17871600966507898_6219337671047249520_n.jpg'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section className="hero" id="inicio" ref={ref}>
      {/* Parallax background */}
      <motion.div className="hero-bg" style={{ y }}>
        <img src={HERO_IMG} alt="" aria-hidden="true" />
      </motion.div>

      {/* Gradient overlays */}
      <div className="hero-overlay-top" />
      <div className="hero-overlay-bottom" />

      {/* Content */}
      <motion.div className="hero-content" style={{ opacity }}>
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Esmeralda 1342A · San Javier
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          IV Medio<br />
          <em>Restobar</em>
        </motion.h1>

        <motion.p
          className="hero-slogan"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
        >
          "Vuelve al IV Medio, pero con tragos 🍸"
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
        >
          <motion.a
            href="#menu"
            className="btn-primary"
            whileHover={{ scale: 1.04, backgroundColor: '#4e1e11' }}
            whileTap={{ scale: 0.97 }}
          >
            Ver el menú
          </motion.a>
          <motion.a
            href="#galeria"
            className="btn-secondary"
            whileHover={{ scale: 1.04, borderColor: '#c9a776', color: '#c9a776' }}
            whileTap={{ scale: 0.97 }}
          >
            Ver fotos
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="hero-scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="scroll-arrow" />
      </motion.div>
    </section>
  )
}

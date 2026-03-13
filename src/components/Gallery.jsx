import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ALL_IMAGES = [
  '642906809_17878171692507898_7838804277659587434_n.jpg',
  '623930835_17873269665507898_5575716694124456492_n.jpg',
  '624602203_17873269638507898_1034585190703249145_n.jpg',
  '621878922_17873269656507898_7223663304910381909_n.jpg',
  '624445485_17873269620507898_1432890066094613881_n.jpg',
  '649070581_17878171722507898_7192727939486983011_n.jpg',
  '642986215_17878171713507898_4623096048698783311_n.jpg',
  '640451582_17878171740507898_1639361682888419693_n.jpg',
  '632929801_17875733736507898_4839129596308172974_n.jpg',
  '645597174_17877855234507898_997330349838630794_n.jpg',
  '627911493_17873897472507898_386957599531247068_n.jpg',
  '622566089_17873269647507898_5480079745484299745_n.jpg',
  '623833898_17873269629507898_9197526108613365353_n.jpg',
  '618900847_17871969468507898_7356902055309587442_n.jpg',
  '641809606_17877721497507898_8618180847651742172_n.jpg',
  '642964247_17878171701507898_3398700223317220518_n.jpg',
  '629660082_17875219566507898_7367957601018579261_n.jpg',
  '615244742_17871714363507898_5700233965216592002_n.jpg',
  '612807244_17871600966507898_6219337671047249520_n.jpg',
  '622401888_17873293896507898_1478773455436099840_n.jpg',
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  // Keyboard navigation
  useEffect(() => {
    if (selected === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowRight') setSelected(i => (i + 1) % ALL_IMAGES.length)
      if (e.key === 'ArrowLeft')  setSelected(i => (i - 1 + ALL_IMAGES.length) % ALL_IMAGES.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  // Lock scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = selected !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  return (
    <section className="gallery-section" id="galeria">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">El local</p>
          <h2 className="section-title">Nuestro <em>Ambiente</em></h2>
          <p className="section-sub">Fotos del local y nuestros platos</p>
          <div className="chalk-rule" />
        </motion.div>

        {/* Masonry grid */}
        <motion.div
          className="masonry-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {ALL_IMAGES.map((img, i) => (
            <motion.div
              key={img}
              className="masonry-item"
              whileHover={{ scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              onClick={() => setSelected(i)}
            >
              <img src={`/img/${img}`} alt={`IV Medio foto ${i + 1}`} loading="lazy" />
              <motion.div
                className="masonry-overlay"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="lightbox-inner"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="lb-close" onClick={() => setSelected(null)}>✕</button>
              <button className="lb-prev" onClick={() => setSelected(i => (i - 1 + ALL_IMAGES.length) % ALL_IMAGES.length)}>‹</button>
              <img
                src={`/img/${ALL_IMAGES[selected]}`}
                alt={`Foto ${selected + 1}`}
              />
              <button className="lb-next" onClick={() => setSelected(i => (i + 1) % ALL_IMAGES.length)}>›</button>
              <div className="lb-counter">{selected + 1} / {ALL_IMAGES.length}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

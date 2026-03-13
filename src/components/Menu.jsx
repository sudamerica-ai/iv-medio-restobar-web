import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORY_IMAGES = {
  compartir:    '642906809_17878171692507898_7838804277659587434_n.jpg',
  fajitas:      '623930835_17873269665507898_5575716694124456492_n.jpg',
  carnes:       '621878922_17873269656507898_7223663304910381909_n.jpg',
  hamburguesas: '624602203_17873269638507898_1034585190703249145_n.jpg',
  sandwiches:   '624445485_17873269620507898_1432890066094613881_n.jpg',
  completos:    '649070581_17878171722507898_7192727939486983011_n.jpg',
  ensaladas:    '642986215_17878171713507898_4623096048698783311_n.jpg',
  snacks:       '640451582_17878171740507898_1639361682888419693_n.jpg',
  bebidas:      '632929801_17875733736507898_4839129596308172974_n.jpg',
  postres:      '645597174_17877855234507898_997330349838630794_n.jpg',
  desayunos:    '627911493_17873897472507898_386957599531247068_n.jpg',
}

const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const itemV = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export default function Menu({ menuData }) {
  const [active, setActive] = useState(0)
  const cat = menuData[active]

  return (
    <section className="menu-section" id="menu">
      <div className="container">
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Carta del día</p>
          <h2 className="section-title">Nuestra <em>Carta</em></h2>
          <p className="section-sub">Escrita en la pizarra, directo al corazón</p>
          <div className="chalk-rule" />
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="menu-tabs"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {menuData.map((c, i) => (
            <motion.button
              key={c.id}
              className={`menu-tab${i === active ? ' active' : ''}`}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <span className="tab-emoji">{c.emoji}</span>
              <span className="tab-label">{c.categoria}</span>
              {i === active && (
                <span className="tab-count">({c.items.length} platos)</span>
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Animated category content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            className="menu-category"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {/* Category hero image */}
            {CATEGORY_IMAGES[cat.id] && (
              <motion.div
                className="category-image"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={`/img/${CATEGORY_IMAGES[cat.id]}`}
                  alt={cat.categoria}
                  loading="lazy"
                />
                <div className="category-image-overlay">
                  <h3 className="category-title">
                    {cat.emoji} {cat.categoria}
                  </h3>
                  {cat.descripcion && (
                    <p className="category-desc">{cat.descripcion}</p>
                  )}
                </div>
              </motion.div>
            )}

            {/* Menu items */}
            <motion.div
              className="menu-grid"
              variants={containerV}
              initial="hidden"
              animate="show"
            >
              {cat.items.map((item) => (
                <motion.div
                  key={item.nombre}
                  className="menu-card glass"
                  variants={itemV}
                  whileHover={{ scale: 1.02, y: -4, borderColor: 'rgba(170,133,85,0.45)' }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                >
                  <div className="menu-card-body">
                    <h4 className="item-name">{item.nombre}</h4>
                    {item.descripcion && (
                      <p className="item-desc">{item.descripcion}</p>
                    )}
                  </div>
                  <div className="item-price">{item.precio}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Nota */}
            {cat.nota && (
              <motion.div
                className="menu-nota"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <span className="nota-icon">📌</span>
                {cat.nota}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

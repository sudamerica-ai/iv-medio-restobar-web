import { motion } from 'framer-motion'

export default function ImageStrip({ images, height = '260px', label = null }) {
  return (
    <div className="image-strip" style={{ '--strip-height': height }}>
      {label && <div className="strip-label">{label}</div>}
      <div className="strip-track">
        {/* Double the images for seamless scroll */}
        {[...images, ...images].map((src, i) => (
          <motion.div
            key={i}
            className="strip-item"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          >
            <img src={`/img/${src}`} alt="" loading="lazy" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

import { useState, useEffect } from 'react'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import ImageStrip    from './components/ImageStrip'
import Menu          from './components/Menu'
import Gallery       from './components/Gallery'
import Contact       from './components/Contact'
import Footer        from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import './App.css'

// Image strips (fotos entre secciones)
const STRIP_1 = [
  '622566089_17873269647507898_5480079745484299745_n.jpg',
  '623833898_17873269629507898_9197526108613365353_n.jpg',
  '618900847_17871969468507898_7356902055309587442_n.jpg',
  '641809606_17877721497507898_8618180847651742172_n.jpg',
  '615244742_17871714363507898_5700233965216592002_n.jpg',
]

const STRIP_2 = [
  '642964247_17878171701507898_3398700223317220518_n.jpg',
  '622401888_17873293896507898_1478773455436099840_n.jpg',
  '645597174_17877855234507898_997330349838630794_n.jpg',
  '649070581_17878171722507898_7192727939486983011_n.jpg',
  '632929801_17875733736507898_4839129596308172974_n.jpg',
]

export default function App() {
  const [menuData, setMenuData] = useState([])

  useEffect(() => {
    fetch('/menu.json')
      .then(r => r.json())
      .then(setMenuData)
      .catch(err => console.error('Error cargando menú:', err))
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <ImageStrip images={STRIP_1} height="320px" label="🍽️ Almuerzos · Parrilla · Tragos" />
      <div className="section-divider" />
      {menuData.length > 0 && <Menu menuData={menuData} />}
      <div className="section-divider" />
      <ImageStrip images={STRIP_2} height="320px" label="📍 Esmeralda 1342A · San Javier" />
      <div className="section-divider" />
      <Gallery />
      <div className="section-divider" />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

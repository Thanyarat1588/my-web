import { useState, useEffect, useRef } from 'react'
import './App.css'

import bgImg         from './assets/bg.png'
import mangoImg      from './assets/mango.png'
import strawberryImg from './assets/Strawberry.png'
import coconutImg    from './assets/Coconut.png'
import orangeImg     from './assets/Orange.png'
import watermelonImg from './assets/Watermelon.png'
import matchaImg     from './assets/Matcha.png'

// Gallery images — วางไฟล์ใน src/assets/gallery/
import g1 from './assets/Sunny Vibes.png'
import g2 from './assets/Tropical Drinks.png'
import g3 from './assets/Fresh Juice.png'
import g4 from './assets/Ocean Fresh.png'
import g5 from './assets/Matcha Mood.png'
import g6 from './assets/Summer Sips.png'
import g7 from './assets/Coconut Chill.png'


/* ── DATA ─────────────────────────────────────── */
const MENU = [
  { id:1, img:mangoImg,      name:'Mango Smoothie',        name_th:'แมงโก้ สมูทตี้',          price:'89', desc:'มะม่วงสดหวาน ผสมโยเกิร์ตกรีกครีมมี่ เสิร์ฟเย็นจัด',          tag:'Best Seller', tagColor:'#FF6B6B' },
  { id:2, img:strawberryImg, name:'Strawberry Yogurt',     name_th:'สตรอว์เบอร์รี่โยเกิร์ต', price:'79', desc:'สตรอว์เบอร์รี่สดผสมโยเกิร์ตหนา ราดน้ำผึ้งออร์แกนิก',        tag:'New',         tagColor:'#4ECDC4' },
  { id:3, img:coconutImg,    name:'Coconut Coffee',        name_th:'โคโค่นัท คอฟฟี่',         price:'99', desc:'กาแฟพิเศษผสมกะทิมะพร้าวสด หอมครีมมี่เป็นเอกลักษณ์',         tag:'Premium',     tagColor:'#A0783A' },
  { id:4, img:orangeImg,     name:'Tropical Orange Soda',  name_th:'ส้มโซดาทรอปิคอล',         price:'69', desc:'น้ำส้มคั้นสดบีบพริกไทยเม็ดกลม เติมโซดาซ่าฟองฟู่ชื่นใจ',   tag:'Refreshing',  tagColor:'#FF8E53' },
  { id:5, img:watermelonImg, name:'Watermelon Fresh Juice',name_th:'น้ำแตงโมสด',              price:'65', desc:'แตงโมสายพันธุ์หวาน คั้นสดทุกแก้ว ไม่เติมน้ำตาลหรือสี',     tag:'Healthy',     tagColor:'#66BB6A' },
  { id:6, img:matchaImg,     name:'Matcha Coconut',        name_th:'มัทฉะ โคโค่นัท',           price:'95', desc:'ผงมัทฉะเกรดพรีเมียมจากญี่ปุ่น ผสมนมมะพร้าวออร์แกนิกแท้', tag:'Popular',     tagColor:'#7B68EE' },
]

const REVIEWS = [
  { name:'Mina K.', avatar:'🌸', stars:5, text:'บรรยากาศสวยมาก เหมือนนั่งอยู่ที่รีสอร์ทเลย Mango Smoothie อร่อยมากกก จะมาใหม่แน่นอนค่ะ', date:'May 2025' },
  { name:'Prae S.', avatar:'🌺', stars:5, text:'Coconut Coffee เป็นเมนูเด็ดที่สุดในชีวิต! หอมมะพร้าวนุ่มๆ กลมกล่อม ราคาก็ไม่แพงด้วย', date:'Apr 2025' },
  { name:'Tae W.', avatar:'🌻', stars:5, text:'ร้านสวยมาก โพสต์ลง IG ได้เลย! Matcha Coconut รสเยี่ยม มีกลิ่นมัทฉะหอมโชยชัด ♡', date:'Apr 2025' },
]

const GALLERY = [
  { img: g1, label: 'Sunny Vibes',     tag: '☀️', span: 'tall'   },
  { img: g2, label: 'Tropical Drinks', tag: '🍹', span: 'normal' },
  { img: g3, label: 'Fresh Juice',     tag: '🍊', span: 'normal' },
  { img: g4, label: 'Ocean Fresh',     tag: '🌊', span: 'wide'   },
  { img: g5, label: 'Matcha Mood',     tag: '🍵', span: 'normal' },
  { img: g6, label: 'Summer Sips',     tag: '🌅', span: 'normal' },
  { img: g7, label: 'Coconut Chill',   tag: '🥥', span: 'normal' },

]

/* ── COMPONENTS ───────────────────────────────── */
function StarRating({ count }) {
  return (
    <span className="stars">
      {'★'.repeat(count)}
      <span className="stars-empty">{'★'.repeat(5 - count)}</span>
    </span>
  )
}

function MenuCard({ item, onOrder }) {
  return (
    <div className="menu-card fade-in-up">
      {item.tag && <span className="menu-tag" style={{ background: item.tagColor }}>{item.tag}</span>}
      <div className="menu-img-wrap">
        <img src={item.img} alt={item.name} className="menu-img" />
      </div>
      <div className="menu-info">
        <h3 className="menu-name">{item.name}</h3>
        <p className="menu-name-th">{item.name_th}</p>
        <p className="menu-desc">{item.desc}</p>
        <div className="menu-footer">
          <span className="menu-price">฿{item.price}</span>
          <button className="btn-order" onClick={() => onOrder(item)}>Order Now</button>
        </div>
      </div>
    </div>
  )
}

/* ── APP ──────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled]   = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [toastMsg, setToastMsg]   = useState('')
  const [menuOpen, setMenuOpen]   = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  function showToast(msg) {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(''), 2800)
  }

  function handleOrder(item) {
    setCartCount(c => c + 1)
    showToast(`Added "${item.name}" to cart 🛒`)
  }

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="app">

      {/* TOAST */}
      {toastMsg && <div className="toast">{toastMsg}</div>}

      {/* NAV */}
      <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#home" className="nav-logo">
            <span>🌿</span>
            <span className="logo-text">SunSip</span>
          </a>
          {/* desktop links */}
          <ul className="nav-links">
            {['menu','promotion','gallery','about'].map(id => (
              <li key={id}>
                <a href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <button className="cart-btn" onClick={() => showToast('Checkout coming soon! ☕')}>
              🛒{cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
        {/* mobile drawer */}
        {menuOpen && (
          <div className="mobile-drawer">
            {['menu','promotion','gallery','about'].map(id => (
              <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        className="hero-section"
        id="home"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-label">✦ Fresh · Natural · Tropical ✦</p>
          <h1 className="hero-title">
            Fresh Smoothies<br />
            <span className="hero-accent">for Your Summer Day</span>
          </h1>
          <p className="hero-sub">
            เครื่องดื่มสดใหม่ทุกแก้ว คัดสรรผลไม้คุณภาพดี<br />
            เพื่อวันร้อนๆ ที่สดชื่นที่สุด
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => scrollTo('menu')}>View Menu 🍹</button>
            <button className="btn-secondary" onClick={() => scrollTo('about')}>Our Story</button>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>15+</strong><span>เมนูสด</span></div>
            <div className="stat-sep" />
            <div className="stat"><strong>4.9★</strong><span>คะแนนรีวิว</span></div>
            <div className="stat-sep" />
            <div className="stat"><strong>500+</strong><span>ลูกค้าต่อวัน</span></div>
          </div>
        </div>
      </section>

      {/* PROMO */}
      <section className="promo-section" id="promotion">
        <div className="container">
          <div className="promo-badge">🎉 Promotion</div>
          <h2 className="promo-title">Happy Hour สุดพิเศษ</h2>
          <p className="promo-desc">ลด 20% ทุกเมนูสมูทตี้ เวลา 14:00–17:00 น. ทุกวัน</p>
          <div className="promo-grid">
            {[
              { icon:'☀️', title:'Buy 2 Get 1', sub:'ทุกวันศุกร์–อาทิตย์' },
              { icon:'🎂', title:'Birthday Free', sub:'ฟรี 1 แก้ว วันเกิดของคุณ' },
              { icon:'📱', title:'Follow & Save', sub:'Follow IG ลด 10% ทันที' },
            ].map((c, i) => (
              <div key={i} className="promo-card glass">
                <span className="promo-icon">{c.icon}</span>
                <strong>{c.title}</strong>
                <small>{c.sub}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section" id="menu" ref={menuRef}>
        <div className="container">
          <div className="section-head">
            <p className="section-label">Our Menu</p>
            <h2 className="section-title">เมนูแนะนำ</h2>
            <p className="section-sub">คัดสรรเมนูพิเศษจากผลไม้สดคุณภาพเกรด A ทุกวัน</p>
          </div>
          <div className="menu-grid">
            {MENU.map(item => <MenuCard key={item.id} item={item} onOrder={handleOrder} />)}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews-section" id="reviews">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Customer Love</p>
            <h2 className="section-title white">รีวิวจากลูกค้า</h2>
            <p className="section-sub muted">ความประทับใจที่ลูกค้าแบ่งปัน</p>
          </div>
          <div className="reviews-grid">
            {REVIEWS.map((r, i) => (
              <div key={i} className="review-card glass fade-in-up">
                <div className="review-top">
                  <span className="review-avatar">{r.avatar}</span>
                  <div>
                    <strong className="review-name">{r.name}</strong>
                    <small className="review-date">{r.date}</small>
                  </div>
                  <StarRating count={r.stars} />
                </div>
                <p className="review-text">"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section" id="gallery">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Gallery</p>
            <h2 className="section-title">แกลเลอรี่ร้าน</h2>
            <p className="section-sub">บรรยากาศสวยถ่ายรูปได้ทุกมุม #SunSipCafe</p>
          </div>
          <div className="gallery-grid">
            {GALLERY.map((g, i) => (
              <div key={i} className={`gallery-card fade-in-up gallery-${g.span}`}>
                <img src={g.img} alt={g.label} className="gallery-img" />
                <div className="gallery-overlay">
                  <span className="gallery-tag">{g.tag}</span>
                  <span className="gallery-label">{g.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="container about-inner">
          <p className="section-label">About Us</p>
          <h2 className="section-title">เรื่องราวของเรา</h2>
          <p className="about-text">
            SunSip เกิดจากความรักในผลไม้สดและความต้องการให้ทุกคนได้ลิ้มรสความสดชื่น
            เราคัดเลือกผลไม้คุณภาพดีจากสวนท้องถิ่น เตรียมสดทุกวัน ไม่มีสารเจือปน ไม่เติมสี ไม่ใช้ผงสำเร็จรูป
          </p>
          <div className="values-grid">
            {[
              { icon:'🌿', label:'100% Natural', desc:'ผลไม้สดคุณภาพ' },
              { icon:'❤️', label:'Made with Love', desc:'ทำด้วยใจทุกแก้ว' },
              { icon:'♻️', label:'Eco Friendly', desc:'ใส่ใจสิ่งแวดล้อม' },
            ].map((v, i) => (
              <div key={i} className="value-card glass">
                <span className="value-icon">{v.icon}</span>
                <strong>{v.label}</strong>
                <small>{v.desc}</small>
              </div>
            ))}
          </div>
          <div className="about-info">
            <span>📍 123 Tropical Lane, Ayutthaya 13000</span>
            <span>🕐 Open Daily 08:00 – 21:00</span>
            <span>📞 092-XXX-XXXX</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span>🌿</span>
            <span className="logo-text">SunSip</span>
            <p>Fresh Smoothies · Tropical Vibes</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            {['Menu','Promotion','Gallery','About'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
            ))}
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            {[
              { icon:'📸', handle:'@sunsip.cafe' },
              { icon:'🎵', handle:'@sunsip' },
              { icon:'📘', handle:'SunSip Cafe' },
            ].map(s => (
              <a key={s.handle} href="#" className="social-pill glass">{s.icon} {s.handle}</a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 SunSip Cafe · Made with ☀️ &amp; 🍹
        </div>
      </footer>

    </div>
  )
}
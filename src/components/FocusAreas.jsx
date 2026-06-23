const areas = [
  {
    icon: '📚',
    title: 'शिक्षा',
    desc: 'डिजिटल कक्षाएं, पुस्तकालय और छात्रवृत्ति',
    color: 'saffron',
  },
  {
    icon: '🌾',
    title: 'किसान',
    desc: 'फसल सलाह, सिंचाई और बाजार जोड़',
    color: 'green',
  },
  {
    icon: '🛣️',
    title: 'सड़क',
    desc: 'ग्रामीण कनेक्टिविटी और सुरक्षित रास्ते',
    color: 'earth',
  },
  {
    icon: '🏛️',
    title: 'पंचायत',
    desc: 'पारदर्शी बैठकें और जन शिकायत निवारण',
    color: 'blue',
  },
  {
    icon: '🪪',
    title: 'डिजिटल पहचान',
    desc: 'आधार-लिंक्ड ग्राम सेवा कार्ड',
    color: 'purple',
  },
]

export default function FocusAreas() {
  return (
    <section id="focus" className="section focus">
      <div className="container">
        <div className="section__head">
          <span className="section__label">हमारा फोकस</span>
          <h2>गांव के पांच स्तंभ</h2>
          <p>सूर्यपुरा का विकास मॉडल — सरल, जमीनी और टिकाऊ</p>
        </div>
        <div className="focus__grid">
          {areas.map((area) => (
            <article key={area.title} className={`focus__card focus__card--${area.color}`}>
              <span className="focus__icon" aria-hidden="true">{area.icon}</span>
              <h3>{area.title}</h3>
              <p>{area.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

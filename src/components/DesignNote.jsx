const reasons = [
  {
    title: 'भावनात्मक कनेक्शन',
    text: 'गर्म सूर्यास्त रंग और अनिल सिंह जी जैसे नेता की कहानी — ग्रामीण प्राइड को छूती है।',
  },
  {
    title: 'प्रीमियम लेकिन सरल',
    text: 'साफ टाइपोग्राफी, पर्याप्त स्पेसिंग — जटिलता के बिना भरोसेमंद सरकारी-सामाजिक लुक।',
  },
  {
    title: 'मोबाइल-फर्स्ट',
    text: 'ग्रामीण भारत स्मार्टफोन से जुड़ता है; बड़े टच टारगेट और हिंदी UI प्राथमिकता।',
  },
  {
    title: 'पांच स्तंभ स्पष्ट',
    text: 'शिक्षा, किसान, सड़क, पंचायत, डिजिटल पहचान — एक नज़र में पूरा विकास एजेंडा।',
  },
]

export default function DesignNote() {
  return (
    <section className="section design">
      <div className="container">
        <div className="section__head">
          <span className="section__label">डिज़ाइन विचार</span>
          <h2>हमने ऐसा डिज़ाइन क्यों बनाया?</h2>
        </div>
        <div className="design__grid">
          {reasons.map((item) => (
            <article key={item.title} className="design__card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

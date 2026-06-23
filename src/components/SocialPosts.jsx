const posts = [
  {
    platform: 'Instagram',
    handle: '@suryapura_vikas',
    time: '2 घंटे पहले',
    image: '🌅',
    text: 'सूर्योदय के साथ नई सड़क का उद्घाटन! अब हर खेत तक पहुंच आसान। #सूर्यपुरा #ग्रामविकास',
    likes: '1.2k',
    comments: '89',
  },
  {
    platform: 'Facebook',
    handle: 'सूर्यपुरा ग्राम विकास',
    time: 'कल',
    image: '📖',
    text: 'हमारे बच्चों ने जिला स्तर पर विज्ञान प्रतियोगिता में पहला स्थान जीता। शिक्षा ही सच्ची ताकत है।',
    likes: '856',
    comments: '124',
  },
  {
    platform: 'X (Twitter)',
    handle: '@GramSuryapura',
    time: '3 दिन पहले',
    image: '🌾',
    text: 'किसान मित्र ऐप पर 500+ किसानों ने फसल बीमा पंजीकरण किया। डिजिटल भारत, ग्रामीण भारत।',
    likes: '432',
    comments: '56',
  },
]

const platformColors = {
  Instagram: 'instagram',
  Facebook: 'facebook',
  'X (Twitter)': 'twitter',
}

export default function SocialPosts() {
  return (
    <section id="social" className="section social">
      <div className="container">
        <div className="section__head">
          <span className="section__label">सोशल मीडिया</span>
          <h2>गांव की कहानी, देश तक</h2>
          <p>विकास की खबरें — जुड़ाव और भरोसे के साथ</p>
        </div>
        <div className="social__grid">
          {posts.map((post) => (
            <article
              key={post.handle + post.time}
              className={`social__card social__card--${platformColors[post.platform]}`}
            >
              <header className="social__header">
                <div className="social__avatar" aria-hidden="true">☀️</div>
                <div>
                  <strong>{post.handle}</strong>
                  <span>{post.platform} · {post.time}</span>
                </div>
              </header>
              <div className="social__image" aria-hidden="true">
                <span>{post.image}</span>
              </div>
              <p className="social__text">{post.text}</p>
              <footer className="social__footer">
                <span>❤️ {post.likes}</span>
                <span>💬 {post.comments}</span>
                <span>↗️ शेयर</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

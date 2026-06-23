export default function HeroBanner() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="badge">ग्रामीण भारत का डिजिटल सपना</span>
          <h1>
            सूर्यपुरा में <span>हर घर</span> तक विकास की रोशनी
          </h1>
          <p>
            शिक्षा, किसान, सड़क और पंचायत — एक ही पोर्टल पर।
            हमारे विकास राजदूत अनिल सिंह जी के नेतृत्व में गांव
            आत्मनिर्भर बन रहा है।
          </p>
          <div className="hero__actions">
            <button type="button" className="btn btn--primary">
              योजनाएं देखें
            </button>
            <button type="button" className="btn btn--ghost">
              पंचायत से जुड़ें
            </button>
          </div>
          <div className="hero__stats">
            <div>
              <strong>2,400+</strong>
              <span>परिवार लाभान्वित</span>
            </div>
            <div>
              <strong>18 km</strong>
              <span>नई सड़कें</span>
            </div>
            <div>
              <strong>96%</strong>
              <span>स्कूल उपस्थिति</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__card">
            <div className="hero__portrait" aria-hidden="true">
              <div className="hero__portrait-inner">
                <span className="hero__portrait-emoji">🌾</span>
              </div>
            </div>
            <div className="hero__leader">
              <span className="hero__leader-tag">विकास राजदूत</span>
              <h3>अनिल सिंह जी</h3>
              <p>
                &ldquo;गांव का भविष्य उसकी मिट्टी और उसके बच्चों
                में है — हम दोनों को सशक्त बना रहे हैं।&rdquo;
              </p>
            </div>
          </div>
          <div className="hero__float hero__float--1">📚 शिक्षा केंद्र खुला</div>
          <div className="hero__float hero__float--2">🛣️ सड़क निर्माण 85%</div>
        </div>
      </div>
    </section>
  )
}

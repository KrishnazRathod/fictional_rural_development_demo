export default function MobilePreview() {
  return (
    <section id="mobile" className="section mobile">
      <div className="container mobile__layout">
        <div className="section__head section__head--left">
          <span className="section__label">मोबाइल व्यू</span>
          <h2>जेब में पूरा गांव</h2>
          <p>
            ग्रामीण उपयोगकर्ताओं के लिए बड़े बटन, साफ हिंदी टेक्स्ट
            और तेज लोडिंग — स्मार्टफोन पर भी प्रीमियम अनुभव।
          </p>
        </div>

        <div className="phone" role="img" aria-label="सूर्यपुरा पोर्टल मोबाइल स्क्रीन">
          <div className="phone__notch" aria-hidden="true" />
          <div className="phone__screen">
            <div className="phone__status" aria-hidden="true">
              <span>9:41</span>
              <span>📶 🔋</span>
            </div>
            <div className="phone__app-header">
              <span>☀️ सूर्यपुरा</span>
              <span className="phone__menu">☰</span>
            </div>
            <div className="phone__hero-mini">
              <span className="phone__badge">स्वागत है</span>
              <h3>आपका ग्राम सेवा कार्ड तैयार है</h3>
              <button type="button" className="phone__btn">कार्ड देखें</button>
            </div>
            <div className="phone__quick">
              <div className="phone__quick-item">
                <span>📚</span>
                <small>शिक्षा</small>
              </div>
              <div className="phone__quick-item">
                <span>🌾</span>
                <small>किसान</small>
              </div>
              <div className="phone__quick-item">
                <span>🏛️</span>
                <small>पंचायत</small>
              </div>
              <div className="phone__quick-item">
                <span>🪪</span>
                <small>पहचान</small>
              </div>
            </div>
            <div className="phone__update">
              <strong>नवीनतम अपडेट</strong>
              <p>कल 4 बजे पंचायत भवन में जन सुनवाई</p>
            </div>
            <nav className="phone__nav" aria-hidden="true">
              <span className="phone__nav-item phone__nav-item--active">🏠</span>
              <span className="phone__nav-item">📋</span>
              <span className="phone__nav-item">🔔</span>
              <span className="phone__nav-item">👤</span>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}

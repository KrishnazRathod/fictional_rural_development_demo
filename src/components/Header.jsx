import InstallButton from './InstallButton'

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="logo">
          <span className="logo__icon" aria-hidden="true">☀️</span>
          <div>
            <strong>सूर्यपुरा</strong>
            <span>ग्राम विकास पोर्टल</span>
          </div>
        </div>
        <nav className="nav" aria-label="मुख्य नेविगेशन">
          <a href="#home">होम</a>
          <a href="#focus">विकास</a>
          <a href="#social">सोशल</a>
          <a href="#mobile">मोबाइल</a>
        </nav>
        <div className="header__actions">
          <InstallButton />
          <button type="button" className="btn btn--small btn--primary">
            डिजिटल पहचान
          </button>
        </div>
      </div>
    </header>
  )
}

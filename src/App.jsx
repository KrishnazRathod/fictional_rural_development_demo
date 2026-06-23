import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import FocusAreas from './components/FocusAreas'
import SocialPosts from './components/SocialPosts'
import MobilePreview from './components/MobilePreview'
import DesignNote from './components/DesignNote'
import Footer from './components/Footer'
import InstallPrompt from './components/InstallPrompt'
import { InstallPwaProvider } from './hooks/useInstallPwa.jsx'

export default function App() {
  return (
    <InstallPwaProvider>
      <div className="app">
        <Header />
        <main>
          <HeroBanner />
          <FocusAreas />
          <SocialPosts />
          <MobilePreview />
          <DesignNote />
        </main>
        <Footer />
        <InstallPrompt />
      </div>
    </InstallPwaProvider>
  )
}

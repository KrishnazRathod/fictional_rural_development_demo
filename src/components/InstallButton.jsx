import { useInstallPwa } from '../hooks/useInstallPwa.jsx'

export default function InstallButton() {
  const { canInstall, hasNativePrompt, isIos, install } = useInstallPwa()

  if (!canInstall) return null

  const handleClick = () => {
    if (hasNativePrompt) {
      install()
      return
    }

    if (isIos) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
    }
  }

  return (
    <button
      type="button"
      className="btn btn--install"
      onClick={handleClick}
      title="मोबाइल ऐप के रूप में इंस्टॉल करें"
    >
      <span aria-hidden="true">📲</span>
      <span className="btn--install__label">ऐप इंस्टॉल</span>
    </button>
  )
}

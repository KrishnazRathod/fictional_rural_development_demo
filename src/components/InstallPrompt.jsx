import { useInstallPwa } from '../hooks/useInstallPwa.jsx'

export default function InstallPrompt() {
  const { showPrompt, isIos, hasNativePrompt, install, dismiss } = useInstallPwa()

  if (!showPrompt) return null

  return (
    <div className="install-prompt" role="dialog" aria-labelledby="install-title">
      <div className="install-prompt__card">
        <button
          type="button"
          className="install-prompt__close"
          onClick={dismiss}
          aria-label="बंद करें"
        >
          ×
        </button>

        <div className="install-prompt__icon" aria-hidden="true">📲</div>

        <h2 id="install-title" className="install-prompt__title">
          ऐप के रूप में इंस्टॉल करें
        </h2>

        <p className="install-prompt__text">
          सूर्यपुरा पोर्टल को होम स्क्रीन पर जोड़ें — तेज़ एक्सेस, ऑफ़लाइन सपोर्ट
          और मोबाइल ऐप जैसा अनुभव।
        </p>

        {isIos && !hasNativePrompt ? (
          <p className="install-prompt__ios">
            Safari में <strong>शेयर</strong> बटन दबाएं, फिर{' '}
            <strong>होम स्क्रीन में जोड़ें</strong> चुनें।
          </p>
        ) : (
          <button type="button" className="btn btn--primary install-prompt__btn" onClick={install}>
            अभी इंस्टॉल करें
          </button>
        )}

        <button type="button" className="install-prompt__later" onClick={dismiss}>
          बाद में
        </button>
      </div>
    </div>
  )
}

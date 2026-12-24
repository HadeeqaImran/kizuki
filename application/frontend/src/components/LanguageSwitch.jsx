export default function LanguageSwitch({ english, setEnglish }) {
  return (
    <div className="language-switch" role="group" aria-label={english ? 'Language' : '言語'}>
      <button lang="ja" aria-pressed={!english} onClick={() => setEnglish(false)}>日本語</button>
      <span aria-hidden="true">/</span>
      <button lang="en" aria-pressed={english} onClick={() => setEnglish(true)}>EN</button>
    </div>
  )
}

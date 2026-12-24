import { useState } from 'react'
import { ArrowLeft, ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { requestAuth } from '../auth.js'
import { Brand } from '../components/Brand.jsx'
import LanguageSwitch from '../components/LanguageSwitch.jsx'
import './auth.css'

const messages = {
  INVALID_NAME: ['お名前を1〜40文字で入力してください。', 'Enter a name between 1 and 40 characters.'],
  INVALID_EMAIL: ['正しいメールアドレスを入力してください。', 'Enter a valid email address.'],
  EMPTY_PASSWORD: ['パスワードを入力してください。', 'Enter your password.'],
  INVALID_PASSWORD: ['パスワードは15〜128文字で入力してください。', 'Use 15 to 128 characters for your password.'],
  EMAIL_IN_USE: ['このメールアドレスは登録済みです。ログインしてください。', 'This email is already registered. Please log in.'],
  INVALID_CREDENTIALS: ['メールアドレスまたはパスワードが違います。', 'The email or password is incorrect.'],
  RATE_LIMITED: ['少し時間をおいてから、もう一度お試しください。', 'Too many attempts. Wait a minute and try again.'],
  UNAVAILABLE: ['接続できませんでした。もう一度お試しください。', 'Couldn’t connect. Please try again.'],
}

const fields = {
  INVALID_NAME: 'name', INVALID_EMAIL: 'email', EMAIL_IN_USE: 'email',
  EMPTY_PASSWORD: 'password', INVALID_PASSWORD: 'password',
}

function validate({ name, email, password }, signup) {
  if (signup && (!name || [...name].length > 40)) return 'INVALID_NAME'
  if (email.length > 254 || !/^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(email)) return 'INVALID_EMAIL'
  if (!password) return 'EMPTY_PASSWORD'
  if (signup && ([...password].length < 15 || [...password].length > 128)) return 'INVALID_PASSWORD'
}

function Cover({ english }) {
  return (
    <aside className="auth-cover">
      <a href="#/" className="brand-link" aria-label={english ? 'Kizuki home' : '気づき トップへ'}>
        <Brand compact />
      </a>
      {english ? (
        <p className="auth-motto-english">What you notice<br />each day helps<br /><em>you grow.</em></p>
      ) : (
        <p className="auth-motto">
          <span>日々の<em>気づき</em>が、</span><span>あなたを育てる。</span>
        </p>
      )}
    </aside>
  )
}

export default function AuthPage({ mode, next, english, setEnglish, onSuccess }) {
  const signup = mode === 'signup'
  const [revealed, setRevealed] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const t = (ja, en) => english ? en : ja
  const switchUrl = '#/' + (signup ? 'login' : 'signup') + (next === 'home' ? '' : '?next=' + next)
  const revealLabel = revealed ? t('パスワードを隠す', 'Hide password') : t('パスワードを表示', 'Show password')
  const submitLabel = signup ? t('アカウントを作成', 'Create account') : t('ログイン', 'Log in')

  async function submit(event) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    values.email = values.email.trim()
    if (signup) values.name = values.name.trim()

    const issue = validate(values, signup)
    if (issue) {
      setError(issue)
      form.elements.namedItem(fields[issue]).focus()
      return
    }

    setError('')
    setPending(true)
    try {
      const user = await requestAuth(mode, values)
      onSuccess(user)
    } catch (reason) {
      const code = Object.hasOwn(messages, reason.message) ? reason.message : 'UNAVAILABLE'
      setError(code)
      if (fields[code]) form.elements.namedItem(fields[code]).focus()
    } finally {
      setPending(false)
    }
  }

  const feedback = (name) => fields[error] === name
    ? { 'aria-invalid': true, 'aria-describedby': 'auth-error' }
    : {}

  return (
    <main className="auth-page">
      <Cover english={english} />
      <div className="auth-toolbar">
        <a href="#/"><ArrowLeft size={17} aria-hidden="true" />{t('トップへ戻る', 'Back to home')}</a>
        <LanguageSwitch english={english} setEnglish={setEnglish} />
      </div>
      <section className="auth-panel" aria-labelledby="auth-title">
        <div className="auth-content">
          <header>
            <div className="auth-kicker">{signup ? t('新規登録', 'Sign up') : t('ログイン', 'Log in')}</div>
            <h1 id="auth-title">
              {signup ? t('日記をはじめる', 'Start your journal') : t('おかえりなさい', 'Welcome back')}
              <span>{t('。', '.')}</span>
            </h1>
          </header>

          <form method="post" noValidate onSubmit={submit} onInput={() => setError('')} aria-busy={pending}>
            {signup && (
              <div className="auth-field">
                <label htmlFor="auth-name">{t('お名前', 'Name')}</label>
                <div className="auth-input">
                  <UserRound aria-hidden="true" />
                  <input required id="auth-name" name="name" autoComplete="name" placeholder={t('表示するお名前', 'Your display name')}
                    readOnly={pending} {...feedback('name')} />
                </div>
              </div>
            )}
            <div className="auth-field">
              <label htmlFor="auth-email">{t('メールアドレス', 'Email address')}</label>
              <div className="auth-input">
                <Mail aria-hidden="true" />
                <input required type="email" id="auth-email" name="email" autoComplete="username"
                  autoCapitalize="none" spellCheck="false" placeholder="name@example.com" readOnly={pending} {...feedback('email')} />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="auth-password">{t('パスワード', 'Password')}</label>
              <div className="auth-input">
                <LockKeyhole aria-hidden="true" />
                <input required type={revealed ? 'text' : 'password'} id="auth-password" name="password"
                  autoComplete={signup ? 'new-password' : 'current-password'} autoCapitalize="none" spellCheck="false"
                  placeholder={signup ? t('パスワードを作成', 'Choose a password') : t('パスワードを入力', 'Enter your password')}
                  aria-describedby={signup ? 'password-hint' : undefined} readOnly={pending} {...feedback('password')} />
                <button type="button" aria-label={revealLabel} onClick={() => setRevealed(value => !value)}>
                  {revealed ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </button>
              </div>
              {signup && <small id="password-hint">{t('15〜128文字で入力してください。', 'Use 15 to 128 characters.')}</small>}
            </div>
            {error && <p id="auth-error" role="alert">{messages[error][english ? 1 : 0]}</p>}
            <button className="auth-submit" type="submit" disabled={pending}>
              {pending ? t('処理中…', 'Please wait…') : submitLabel}
              {pending ? <LoaderCircle className="auth-spinner" aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
            </button>
          </form>
          <p className="auth-switch">
            {signup ? t('すでにアカウントをお持ちですか？', 'Already have an account?') : t('はじめての方は', 'New to Kizuki?')}
            <a href={switchUrl}>{signup ? t('ログイン', 'Log in') : t('新規登録', 'Sign up')}</a>
          </p>
        </div>
      </section>
    </main>
  )
}

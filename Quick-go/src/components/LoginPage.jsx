import { useEffect, useState } from 'react'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '../orders.js'

export function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(new URLSearchParams(window.location.search).get('mode') === 'signup')
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = `${isSignUp ? 'Create your account' : 'Log in'} · Quick Go`
  }, [isSignUp])

  function switchMode(event) {
    event.preventDefault()
    const nextMode = !isSignUp
    setIsSignUp(nextMode)
    setNotice('')
    const query = new URLSearchParams(window.location.search)
    if (nextMode) query.set('mode', 'signup')
    else query.delete('mode')
    window.history.replaceState(null, '', `/login${query.size ? `?${query.toString()}` : ''}`)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email')).trim()
    const password = String(form.get('password'))
    setBusy(true)
    setNotice('')
    try {
      const credential = isSignUp
        ? await createUserWithEmailAndPassword(auth, email, password)
        : await signInWithEmailAndPassword(auth, email, password)
      if (isSignUp) {
        await updateProfile(credential.user, { displayName: String(form.get('name')).trim() }).catch(() => {})
      }
      const next = new URLSearchParams(window.location.search).get('next') || '/'
      const destination = new URL(next, window.location.origin)
      window.location.assign(destination.origin === window.location.origin && ['/cart', '/tracking'].includes(destination.pathname) ? destination.pathname + destination.search : '/')
    } catch (error) {
      const messages = {
        'auth/email-already-in-use': 'An account already exists for this email. Please log in instead.',
        'auth/weak-password': 'Choose a stronger password.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/network-request-failed': 'Unable to reach Firebase. Check your connection and try again.',
        'auth/operation-not-allowed': 'Email and password sign-in is not enabled in Firebase.',
        'auth/unauthorized-domain': 'This site is not an authorized Firebase Authentication domain.',
      }
      setNotice(messages[error.code] || (isSignUp ? 'Unable to create your account. Please try again.' : 'Unable to log in. Check your email and password and try again.'))
      setBusy(false)
    }
  }

  return (
    <main className="login-shell">
      <a href="/" className="login-brand" aria-label="Quick Go home">
        <img src="/assets/logo.webp" alt="Quick Go" />
      </a>
      <a href="/" className="login-back"><span aria-hidden="true">←</span> Back to marketplace</a>

      <div className="login-layout">
        <section className="login-story" aria-labelledby="story-title">
          <span className="login-eyebrow"><i /> THE MARKET, MOVING</span>
          <h1 id="story-title">Good things<br />move <em>quickly.</em></h1>
          <p>Your next great find—or your next happy customer—is just around the corner.</p>
          <div className="login-proof">
            <div className="proof-avatars" aria-hidden="true"><span>Q</span><span>G</span><span>+</span></div>
            <span>Local finds. Real people.<br /><strong>All in one place.</strong></span>
          </div>
          <div className="story-orbit" aria-hidden="true"><span>Q</span><i /><b /></div>
        </section>

        <section className="login-panel" aria-labelledby="login-title">
          <span className="panel-kicker">YOUR QUICK GO ACCOUNT</span>
          <h2 id="login-title">{isSignUp ? 'Join the good finds.' : 'Welcome back.'}</h2>
          <p className="panel-subtitle">Sign in to manage your orders and discover local finds.</p>

          <form className="login-form" onSubmit={handleSubmit}>
            {isSignUp && <label className="login-field"><span>Your name</span><input name="name" autoComplete="name" placeholder="How should we call you?" maxLength="60" required /></label>}
            <label className="login-field"><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label className="login-field"><span>Password</span><span className="password-wrap"><input name="password" type={showPassword ? 'text' : 'password'} autoComplete={isSignUp ? 'new-password' : 'current-password'} placeholder="Enter your password" minLength="8" required /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></span></label>
            {notice && <p className="login-notice" role="status">{notice}</p>}
            <button className="login-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : isSignUp ? 'Create account' : 'Log in'} <span aria-hidden="true">↗</span></button>
          </form>

          <p className="login-switch">{isSignUp ? 'Already part of Quick Go?' : 'New to Quick Go?'} <a href={`/login${isSignUp ? '' : '?mode=signup'}`} onClick={switchMode}>{isSignUp ? 'Log in' : 'Create an account'}</a></p>
          <p className="login-terms">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
        </section>
      </div>
      <footer className="login-footer"><span>© 2026 Quick Go</span><span>Made for your next good thing.</span></footer>
    </main>
  )
}

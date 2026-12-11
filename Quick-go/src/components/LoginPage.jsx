import { useEffect, useState } from 'react'
import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '../firebase.js'

const roles = [
  { id: 'buyer', title: 'I’m here to shop', detail: 'Discover finds from local sellers', icon: '↗' },
  { id: 'seller', title: 'I’m here to sell', detail: 'Grow your business on Quick Go', icon: '◫' },
]

export function LoginPage() {
  const [role, setRole] = useState(new URLSearchParams(window.location.search).get('role') === 'seller' ? 'seller' : 'buyer')
  const [isSignUp, setIsSignUp] = useState(new URLSearchParams(window.location.search).get('mode') === 'signup')
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = `${isSignUp ? 'Create your account' : 'Log in'} · Quick Go`
  }, [isSignUp])

  function chooseRole(nextRole) {
    setRole(nextRole)
    const query = new URLSearchParams(window.location.search)
    query.set('role', nextRole)
    window.history.replaceState(null, '', `/login?${query.toString()}`)
  }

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

  function getAccounts() {
    try {
      const accounts = JSON.parse(localStorage.getItem('qg_accounts') || '{}')
      return accounts && typeof accounts === 'object' && !Array.isArray(accounts) ? accounts : {}
    } catch {
      return {}
    }
  }

  function cacheAccount(user, type, name) {
    try {
      const accounts = getAccounts()
      accounts[user.email] = {
        id: user.uid,
        em: user.email,
        co: user.displayName || name || user.email,
        type,
      }
      localStorage.setItem('qg_accounts', JSON.stringify(accounts))
      localStorage.setItem('qg_session', user.email)
    } catch (error) {
      console.error('Unable to cache the signed-in profile.', error)
    }
  }

  function authErrorMessage(error) {
    switch (error?.code) {
      case 'auth/email-already-in-use':
        return 'An account with this email already exists. Try logging in instead.'
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Incorrect email or password.'
      case 'auth/invalid-email':
        return 'Enter a valid email address.'
      case 'auth/weak-password':
        return 'Choose a stronger password with at least 8 characters.'
      case 'auth/too-many-requests':
        return 'Too many attempts. Please wait a moment and try again.'
      case 'auth/network-request-failed':
        return 'Unable to reach the sign-in service. Check your internet connection and try again.'
      case 'auth/operation-not-allowed':
        return 'Email and password sign-in is not enabled for this Firebase project.'
      case 'auth/unauthorized-domain':
        return 'This website domain is not authorized in Firebase Authentication. Add it under Authentication settings > Authorized domains.'
      default:
        return error instanceof Error ? error.message : 'Unable to sign in. Please try again.'
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim().toLowerCase()
    const password = String(form.get('password') || '')

    setNotice('')

    if (password.length < 8) {
      setNotice('Password must be at least 8 characters.')
      return
    }

    setIsSubmitting(true)

    try {
      if (isSignUp) {
        if (!name) {
          setNotice(role === 'seller' ? 'Please enter your business name.' : 'Please enter your name.')
          return
        }

        const credential = await createUserWithEmailAndPassword(auth, email, password)
        await updateProfile(credential.user, { displayName: name })
        cacheAccount(credential.user, role === 'seller' ? 'company' : 'shopper', name)
      } else {
        const credential = await signInWithEmailAndPassword(auth, email, password)
        const account = getAccounts()[credential.user.email]
        const type = account?.id === credential.user.uid ? account.type : 'shopper'
        cacheAccount(credential.user, type, account?.co)
      }

      window.location.assign('/')
    } catch (error) {
      setNotice(authErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handlePasswordReset() {
    const email = document.querySelector('input[name="email"]')?.value.trim().toLowerCase()
    if (!email) {
      setNotice('Enter your email address first, then select “Forgot password?”.')
      return
    }

    setIsSubmitting(true)
    setNotice('')
    try {
      await sendPasswordResetEmail(auth, email)
      setNotice('If an account exists for that email, a password reset link has been sent.')
    } catch (error) {
      setNotice(authErrorMessage(error))
    } finally {
      setIsSubmitting(false)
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
          <p className="panel-subtitle">{isSignUp ? 'Choose your lane and get started.' : 'Choose how you want to get moving.'}</p>

          <div className="role-picker" role="group" aria-label="Choose your account type">
            {roles.map((item) => (
              <button
                className={`role-option${role === item.id ? ' is-selected' : ''}`}
                key={item.id}
                type="button"
                aria-pressed={role === item.id}
                onClick={() => chooseRole(item.id)}
              >
                <span className="role-icon" aria-hidden="true">{item.icon}</span>
                <span className="role-copy"><strong>{item.title}</strong><small>{item.detail}</small></span>
                <span className="role-check" aria-hidden="true">{role === item.id ? '✓' : ''}</span>
              </button>
            ))}
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {isSignUp && <label className="login-field"><span>{role === 'seller' ? 'Business name' : 'Your name'}</span><input name="name" autoComplete="name" placeholder={role === 'seller' ? 'Your shop name' : 'How should we call you?'} required /></label>}
            <label className="login-field"><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label className="login-field"><span>Password</span><span className="password-wrap"><input name="password" type={showPassword ? 'text' : 'password'} autoComplete={isSignUp ? 'new-password' : 'current-password'} placeholder="Enter your password" minLength="8" required /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></span></label>
            {!isSignUp && <button className="forgot-link" type="button" onClick={handlePasswordReset} disabled={isSubmitting}>Forgot password?</button>}
            {notice && <p className="login-notice" role="status">{notice}</p>}
            <button className="login-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Please wait…' : isSignUp ? 'Create account' : 'Log in'} <span aria-hidden="true">↗</span></button>
          </form>

          <p className="login-switch">{isSignUp ? 'Already part of Quick Go?' : 'New to Quick Go?'} <a href={`/login${isSignUp ? '' : '?mode=signup'}`} onClick={switchMode}>{isSignUp ? 'Log in' : 'Create an account'}</a></p>
          <p className="login-terms">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
        </section>
      </div>
      <footer className="login-footer"><span>© 2026 Quick Go</span><span>Made for your next good thing.</span></footer>
    </main>
  )
}

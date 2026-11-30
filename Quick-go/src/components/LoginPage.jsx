import { useEffect, useState } from 'react'

const roles = [
  { id: 'buyer', title: 'I’m here to shop', detail: 'Discover finds from local sellers', icon: '↗' },
  { id: 'seller', title: 'I’m here to sell', detail: 'Grow your business on Quick Go', icon: '◫' },
]

export function LoginPage() {
  const [role, setRole] = useState(new URLSearchParams(window.location.search).get('role') === 'seller' ? 'seller' : 'buyer')
  const [isSignUp, setIsSignUp] = useState(new URLSearchParams(window.location.search).get('mode') === 'signup')
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')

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

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('Secure sign-in is not connected yet. Your details were not sent or saved. Connect an authentication provider to enable accounts.')
  }

  return (
    <main className="login-shell">
      <a href="/" className="login-brand" aria-label="Quick Go home">
        <img src="/assets/logo.webp" alt="Quick Go" />
        <span>Quick Go</span>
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
            {!isSignUp && <a className="forgot-link" href="mailto:support@quickgo.example?subject=Password%20help">Forgot password?</a>}
            {notice && <p className="login-notice" role="status">{notice}</p>}
            <button className="login-submit" type="submit">{isSignUp ? 'Create account' : 'Log in'} <span aria-hidden="true">↗</span></button>
          </form>

          <p className="login-switch">{isSignUp ? 'Already part of Quick Go?' : 'New to Quick Go?'} <a href={`/login${isSignUp ? '' : '?mode=signup'}`} onClick={switchMode}>{isSignUp ? 'Log in' : 'Create an account'}</a></p>
          <p className="login-terms">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
        </section>
      </div>
      <footer className="login-footer"><span>© 2026 Quick Go</span><span>Made for your next good thing.</span></footer>
    </main>
  )
}

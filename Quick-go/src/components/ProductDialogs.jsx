export function ProductDialogs() {
  return (
    <>
      <dialog id="mdlg" className="wide">
        <div className="dialog-frame">
          <button className="x" id="mx" type="button" aria-label="Close">×</button>
          <div className="fm" id="mbody" />
        </div>
      </dialog>
      <dialog id="pdlg" className="wide">
        <div className="dialog-frame">
          <button className="x" id="px" type="button" aria-label="Close">×</button>
          <div id="pbody" />
        </div>
      </dialog>
      <dialog id="cdlg">
        <div className="fm">
          <h2>Your cart</h2>
          <div id="cl" />
          <div className="srow tot" id="ct" />
          <div className="acts">
            <button className="btn ghost" id="cx" type="button">Keep shopping</button>
            <button className="btn" id="tocheckout" type="button">Checkout</button>
          </div>
        </div>
      </dialog>
      <dialog id="kdlg">
        <form className="fm" id="kf">
          <h2>Checkout</h2>
          <label>Full name<input name="nm" required maxLength="60" autoComplete="name" /></label>
          <div className="row">
            <label>Phone<input name="ph" type="tel" required autoComplete="tel" /></label>
            <label>Email<input name="em" type="email" required autoComplete="email" /></label>
          </div>
          <label>Delivery address<input name="ad" required maxLength="120" autoComplete="street-address" /></label>
          <label>City<input name="ci" required maxLength="40" autoComplete="address-level2" /></label>
          <div className="row">
            <label>Delivery
              <select name="dl">
                <option value="s">Standard · $1.99 · ~45 min</option>
                <option value="x">Express · $3.99 · ~20 min</option>
              </select>
            </label>
            <label>Payment
              <select name="py">
                <option>Mobile money</option>
                <option>Cash on delivery</option>
                <option>Card (link sent after order)</option>
              </select>
            </label>
          </div>
          <label>Promo code<input name="pc" maxLength="20" placeholder="QUICKGO" /></label>
          <div id="ksum" />
          <div className="acts">
            <button className="btn ghost" id="kx" type="button">Back</button>
            <button className="btn" type="submit">Place order</button>
          </div>
          <p className="note">Demo checkout: no payment is taken and sellers are not notified yet.</p>
        </form>
        <div className="fm" id="kdone" hidden>
          <h2>Thank you!</h2>
          <p id="kmsg" />
          <div className="acts">
            <button className="btn" id="kclose" type="button">Continue shopping</button>
          </div>
        </div>
      </dialog>
      <dialog id="adlg" className="auth-dialog" aria-labelledby="at" aria-describedby="auth-description">
        <form className="fm auth-form" id="af">
          <div className="auth-brand">
            <img src="/assets/logo.webp" alt="Quick Go" />
            <span>ACCOUNT ACCESS</span>
          </div>
          <h2 id="at">Log in</h2>
          <p className="auth-intro" id="auth-description">Sign in or create an account to manage your Quick Go activity.</p>
          <div className="seg auth-type" id="atype" hidden>
            <label className="auth-choice"><input type="radio" name="ty" value="seller" /><span><strong>Seller</strong><small>Manage your business and listings</small></span></label>
            <label className="auth-choice"><input type="radio" name="ty" value="shopper" /><span><strong>Buyer</strong><small>Discover and order products</small></span></label>
          </div>
          <label id="aco" hidden>Company name<input name="co" maxLength="60" autoComplete="organization" placeholder="Your company name" /></label>
          <label>Email<input name="em" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
          <label>Password<input name="pw" type="password" required minLength="8" autoComplete="current-password" placeholder="Enter your password" aria-describedby="auth-password-hint" /></label>
          <div className="auth-password-feedback" id="auth-password-feedback" hidden>
            <div className="auth-strength-summary">
              <p id="pwm" className="auth-password-note" role="status" aria-live="polite">Add a password to see its strength.</p>
              <div className="auth-strength-meter" data-strength="0" aria-hidden="true">
                <span /><span /><span /><span /><span />
              </div>
            </div>
            <p className="auth-password-hint" id="auth-password-hint">Use at least 8 characters. Longer passphrases are even stronger.</p>
            <ul className="auth-password-rules">
              <li id="pw-rule-minimum">8 characters minimum</li>
              <li id="pw-rule-length">12+ characters</li>
              <li id="pw-rule-case">Uppercase and lowercase</li>
              <li id="pw-rule-number">At least one number</li>
              <li id="pw-rule-symbol">At least one symbol</li>
            </ul>
          </div>
          <label id="apw2" hidden>Confirm password<input name="pw2" type="password" autoComplete="new-password" placeholder="Enter your password again" /><small id="pwmatch" className="auth-password-match" aria-live="polite" /></label>
          <label className="chk auth-show-password"><input type="checkbox" id="showpw" /> Show password</label>
          <div className="msg auth-message" id="amsg" role="alert" aria-live="polite" />
          <div className="auth-actions">
            <button className="btn" id="ago" type="submit">Log in</button>
            <div className="auth-actions-secondary">
              <button className="btn ghost" id="aswitch" type="button">Create account</button>
              <button className="btn ghost" id="acancel" type="button">Cancel</button>
            </div>
          </div>
          <p className="auth-footnote">Demo mode: account information is saved on this device only.</p>
        </form>
      </dialog>
      <dialog id="dlg">
        <form className="fm" id="fm" method="dialog">
          <h2>Post your product</h2>
          <label>Company name<input name="co" required maxLength="60" placeholder="Acme Foods Ltd" /></label>
          <label>Product name<input name="n" required maxLength="60" /></label>
          <div className="row">
            <label>Category<select name="c" id="fc" /></label>
            <label>Price<input name="p" required maxLength="12" placeholder="9.99" /></label>
          </div>
          <label id="newcat" hidden>New category name<input name="nc" maxLength="24" /></label>
          <div className="row">
            <label>Sizes (comma separated, optional)<input name="sz" maxLength="60" placeholder="S, M, L" /></label>
            <label>Colors (optional)<input name="cl" maxLength="60" placeholder="Black, Red" /></label>
          </div>
          <label>Original price (optional, makes it a sale)<input name="w" maxLength="12" placeholder="14.99" /></label>
          <label>Short description<textarea name="d" required maxLength="140" /></label>
          <label>Photo (transparent PNG looks best)<input type="file" name="im" accept="image/*" required /></label>
          <img className="prev-img" id="pv" alt="" />
          <div className="msg" id="msg" />
          <div className="acts">
            <button className="btn ghost" id="cancel" type="button">Cancel</button>
            <button className="btn" id="go" type="submit">Publish</button>
          </div>
        </form>
      </dialog>
    </>
  )
}

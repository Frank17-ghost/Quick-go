export function ProductDialogs({ cartPage = false }) {
  const cartContents = (
    <div className="fm cart-panel">
      <header className="cart-header">
        <div>
          <p className="eyebrow">QUICK GO ORDER</p>
          <h2 id="cart-title">Your cart</h2>
          <p className="cart-subtitle"><span id="cart-item-count">0 items</span> · Review your picks before checkout</p>
        </div>
      </header>
      <div className="cart-layout">
        <div id="cl" className="cart-items" aria-live="polite" />
        <aside className="cart-order-summary" aria-label="Order summary">
          <h3>Order summary</h3>
          <label className="cart-delivery-label" htmlFor="cart-delivery">Delivery option</label>
          <select id="cart-delivery" className="cart-delivery-select" defaultValue="s">
            <option value="s">Standard · $1.99 · ~45 min</option>
            <option value="x">Express · $3.99 · ~20 min</option>
          </select>
          <div className="cart-promo-note"><strong>Free delivery</strong><span>Use QUICKGO at checkout to remove the delivery fee.</span></div>
          <div className="cart-total-list" id="ct" />
          <p className="cart-shipping-note">Estimated total includes your selected delivery. No tax is added in this demo.</p>
          <p className="cart-trust-note">Demo checkout · No payment is collected.</p>
        </aside>
      </div>
      <section className="cart-upsells" id="cart-upsells" aria-labelledby="cart-upsells-title">
        <h3 id="cart-upsells-title">You might also like</h3>
        <div className="cart-upsell-grid" id="cart-upsell-grid" />
      </section>
      <div className="acts cart-actions">
        <button className="btn ghost" id="cx" type="button">Continue shopping</button>
        <button className="btn" id="tocheckout" type="button">Continue to checkout</button>
      </div>
      <p className="cart-footnote">Clear delivery estimates · No payment is taken in this demo</p>
    </div>
  )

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
      {cartPage ? (
        <section className="cart-page-surface" aria-labelledby="cart-title">{cartContents}</section>
      ) : (
        <dialog id="cdlg" className="cart-dialog" aria-labelledby="cart-title">{cartContents}</dialog>
      )}
      <dialog id="kdlg" className="checkout-dialog" aria-labelledby="checkout-title">
        <form className="fm checkout-form" id="kf">
          <header className="checkout-header">
            <p className="eyebrow">QUICK GO ORDER</p>
            <h2 id="checkout-title">Delivery details</h2>
            <p className="cart-subtitle">A few details and your order will be ready.</p>
            <div className="checkout-progress" aria-label="Checkout step 1 of 2"><span className="active" /> <span /> <small>Delivery &amp; payment</small></div>
          </header>
          <div className="checkout-fields">
            <h3>Contact information</h3>
            <label>Full name<input name="nm" required maxLength="60" autoComplete="name" /></label>
            <div className="row">
              <label>Phone<input name="ph" type="tel" required autoComplete="tel" /></label>
              <label>Email<input name="em" type="email" required autoComplete="email" /></label>
            </div>
            <h3>Delivery address</h3>
            <label>Street address<input name="ad" required maxLength="120" autoComplete="street-address" placeholder="House number and street" /></label>
            <label>City<input name="ci" required maxLength="40" autoComplete="address-level2" /></label>
            <h3>Delivery &amp; payment</h3>
            <div className="row">
              <label>Delivery option
                <select name="dl">
                  <option value="s">Standard · $1.99 · ~45 min</option>
                  <option value="x">Express · $3.99 · ~20 min</option>
                </select>
              </label>
              <label>Payment method
                <select name="py">
                  <option>Mobile money</option>
                  <option>Cash on delivery</option>
                  <option>Card (link sent after order)</option>
                </select>
              </label>
            </div>
            <label>Promo code<input name="pc" maxLength="20" placeholder="Enter code" /></label>
          </div>
          <aside className="checkout-summary" aria-label="Order total">
            <h3>Order summary</h3>
            <div id="ksum" />
            <p className="cart-shipping-note">Your order total updates when you change delivery or apply a promo code.</p>
          </aside>
          <div className="acts checkout-actions">
            <button className="btn ghost" id="kx" type="button">Back to cart</button>
            <button className="btn" type="submit">Place order</button>
          </div>
          <p className="note checkout-note">Demo checkout: no payment is taken and sellers are not notified yet.</p>
        </form>
        <div className="fm" id="kdone" hidden>
          <h2>Thank you!</h2>
          <p id="kmsg" />
          <div className="acts">
            <a className="btn" id="ktrack" href="/tracking">Track order</a>
            <button className="btn ghost" id="kclose" type="button">Continue shopping</button>
          </div>
        </div>
      </dialog>
      <dialog id="adlg">
        <form className="fm" id="af">
          <h2 id="at">Log in</h2>
          <div className="seg" id="atype" hidden>
            <label><input type="radio" name="ty" value="seller" defaultChecked /> Company (sell)</label>
            <label><input type="radio" name="ty" value="shopper" /> Shopper (buy)</label>
          </div>
          <label id="aco" hidden>Company name<input name="co" maxLength="60" autoComplete="organization" /></label>
          <label>Email<input name="em" type="email" required autoComplete="email" /></label>
          <label>Password<input name="pw" type="password" required minLength="8" autoComplete="current-password" /></label>
          <label id="apw2" hidden>Confirm password<input name="pw2" type="password" autoComplete="new-password" /></label>
          <small id="pwm" className="note" />
          <label className="chk"><input type="checkbox" id="showpw" /> Show password</label>
          <div className="msg" id="amsg" />
          <div className="acts">
            <button className="btn ghost" id="acancel" type="button">Cancel</button>
            <button className="btn ghost" id="aswitch" type="button">Create account</button>
            <button className="btn" id="ago" type="submit">Log in</button>
          </div>
          <p className="note">Demo accounts are stored on this device only.</p>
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

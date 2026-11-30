export function SiteFooter({ cartPage = false }) {
  const sectionHref = (section) => cartPage ? `/#${section}` : `#${section}`

  return (
    <div className="wrap mx-auto w-full max-w-[1080px] px-4 sm:px-5">
      <footer className="ft2">
        <div>
          <b>Quick Go</b>
          <span>Any business can sell. Local couriers deliver.</span>
          <div className="sub2">
            <input id="subm" type="email" placeholder="Email for offers" aria-label="Email" />
            <button className="btn sm" id="subb" type="button">Subscribe</button>
          </div>
          <small id="subt" />
        </div>
        <div><b>Shop</b><a href={sectionHref('market')}>Marketplace</a><a href={sectionHref('offers')}>Offers</a><a href={sectionHref('arrivals')}>New arrivals</a></div>
        <div><b>Company</b><button className="lnk" type="button" data-sell>Sell on Quick Go</button><a href="#">Become a courier</a><a href="#">About</a></div>
        <div><b>Policies</b><a href="#">Shipping and delivery</a><a href="#">Returns and refunds</a><a href="#">Privacy policy</a><a href="#">Terms of service</a></div>
        <div><b>Contact</b><a href="mailto:support@quickgo.example">support@quickgo.example</a><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">X</a></div>
        <div className="copy">© 2026 Quick Go</div>
      </footer>
    </div>
  )
}

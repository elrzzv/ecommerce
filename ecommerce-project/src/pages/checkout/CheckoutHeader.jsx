import { Link } from 'react-router'
import './CheckoutHeader.css'

function CheckoutHeader({ cart }) {

  let totalItems = 0;
  cart.forEach(item => {totalItems += item.quantity});

  return (
    <div className="checkout-header">
      <div className="header-content">
        <div className="checkout-header-left-section">
          <Link to="/">
            <img className="logo" src="images/logo.png" alt="Logo" />
            <img className="mobile-logo" src="images/mobile-logo.png" alt="Mobile Logo" />
          </Link>
        </div>

        <div className="checkout-header-middle-section">
          Checkout (<Link className="return-to-home-link"
            to="/">{totalItems} items</Link>)
        </div>

        <div className="checkout-header-right-section">
          <img src="images/icons/checkout-lock-icon.png" />
        </div>
      </div>
    </div>
  )
}

export default CheckoutHeader
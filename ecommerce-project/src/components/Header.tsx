import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { NavLink } from 'react-router'
import './Header.css'

type HeaderProps = {
  cart: {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
  }[];
}

function Header({ cart }: HeaderProps) {

  const [searchParams] = useSearchParams();
  const searchFromURL = searchParams.get('search');
  const [searchText, setSearchText] = useState(searchFromURL || '');

  const navigate = useNavigate();

  let totalQuantity = 0;

  if (cart) {
    cart.forEach((cartItem) => {
      totalQuantity += cartItem.quantity;
    })
  }
  
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      search();
    }
  };

  const search = () => {
    navigate(`/?search=${searchText}`);
  }

  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo"
            src="images/logo-white.png" />
          <img className="mobile-logo"
            src="images/mobile-logo-white.png" />
        </NavLink>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search"
          value={searchText} onChange={handleInputChange} onKeyDown={handleKeyDown} />

        <button className="search-button" onClick={search} >
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">

          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  )
}

export default Header
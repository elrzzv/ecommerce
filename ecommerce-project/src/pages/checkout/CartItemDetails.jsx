import { useState } from "react"
import axios from "axios"
import { formatMoney } from "../../utils/money"

export function CartItemDetails({ cartItem, loadCart }) {

  const [isUpdateQuantity, setIsUpdateQuantity] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`)
    await loadCart();
  }

  const setUpdate = async () => {
    isUpdateQuantity && await axios.put(`/api/cart-items/${cartItem.productId}`, { quantity });
    setIsUpdateQuantity(!isUpdateQuantity);
    await loadCart();
  }

  const updateQuantity = (event) => {
    setQuantity(Number(event.target.value));
    if (event.key === 'Enter') setUpdate();
    if (event.key === 'Escape') {
      setQuantity(cartItem.quantity);
      setIsUpdateQuantity(false);
    };
  }

  return (<>
    <img className="product-image"
      src={cartItem.product.image} />

    <div className="cart-item-details">
      <div className="product-name">
        {cartItem.product.name}
      </div>
      <div className="product-price">
        {formatMoney(cartItem.product.priceCents)}
      </div>
      <div className="product-quantity">
        <span>
          Quantity:
          <input type="text" className="quantity-input"
            style={{ opacity: isUpdateQuantity ? 1 : 0 }}
            value={quantity}
            onChange={updateQuantity}
            onKeyDown={updateQuantity} />
          <span className="quantity-label"
            style={{ opacity: isUpdateQuantity ? 0 : 1 }}>
            {quantity}
          </span>
        </span>
        <span className="update-quantity-link link-primary"
          onClick={setUpdate}>
          Update
        </span>
        <span className="delete-quantity-link link-primary"
          onClick={deleteCartItem}>
          Delete
        </span>
      </div>
    </div>
  </>)
}
import axios from 'axios'
import { useState, useEffect } from 'react'
import CheckoutHeader from './CheckoutHeader'
import { OrderSummary } from './OrderSummary'
import './CheckoutPage.css'
import { PaymentSummary } from './PaymentSummary'

function CheckoutPage({ cart, loadCart }) {

  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    
    const fetchCheckoutData = async () => {
      const deliveryOptions = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
      setDeliveryOptions(deliveryOptions.data);

      const paymentSummary = await axios.get('/api/payment-summary');
      setPaymentSummary(paymentSummary.data);
    }

    fetchCheckoutData();
  }, [cart])

  return (
    <>
      <title>Checkout</title>
      <link rel="icon" type="image/svg+xml" href="/icons/cart-favicon.png" />

      <CheckoutHeader cart={cart}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />
          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        </div>
      </div>
    </>
  )
}

export default CheckoutPage
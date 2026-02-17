import { useParams } from 'react-router'
import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header'
import './TrackingPage.css'
import dayjs from 'dayjs';

function TrackingPage({ cart }) {

  const { orderId, productId } = useParams();

  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrderData = async () => {
      const response = await axios.get(`/api/orders/${orderId}?expand=products`)
      setOrder(response.data);
    }

    fetchOrderData();
  }, [orderId]);

  if (!order) { return null; };

  const productDetails = order.products.find(p => p.productId === productId);
  const totalDeliveryTimeMs = productDetails.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
  let deliveryProgressPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
  deliveryProgressPercent = deliveryProgressPercent > 100 ? 100 : deliveryProgressPercent;
  const isPreparing = deliveryProgressPercent < 33;
  const isShipped = deliveryProgressPercent >= 33 && deliveryProgressPercent < 100;
  const isDelivered = deliveryProgressPercent === 100;

  return (
    <>
      <title>Tracking</title>
      <link rel="icon" type="image/svg+xml" href="/icons/tracking-favicon.png" />

      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <a className="back-to-orders-link link-primary" href="/orders">
            View all orders
          </a>

          <div className="delivery-date">
            {deliveryProgressPercent === 100 ? 'Delivered on ' : 'Arriving on '}
            {dayjs(productDetails.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
          </div>

          <div className="product-info">
            {productDetails.product.name}
          </div>

          <div className="product-info">
            Quantity: {productDetails.quantity}
          </div>

          <img className="product-image" src={productDetails.product.image} />

          <div className="progress-labels-container">
            <div className={`progress-label ${isPreparing && 'current-status'}`}>
              Preparing
            </div>
            <div className={`progress-label ${isShipped && 'current-status'}`}>
              Shipped
            </div>
            <div className={`progress-label ${isDelivered && 'current-status'}`}>
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar"
              style={{ width: `${deliveryProgressPercent}%` }}
            >
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TrackingPage
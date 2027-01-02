/*import { Header } from '../../components/Header.jsx';
import './trackingPage.css';

export function TrackingPage(){
    return(
        <>
         <title>Tracking</title>

         <Header />

         <div class="tracking-page">
      <div class="order-tracking">
        <a class="back-to-orders-link link-primary" href="/orders">
          View all orders
        </a>

        <div class="delivery-date">
          Arriving on Monday, June 13
        </div>

        <div class="product-info">
          Black and Gray Athletic Cotton Socks - 6 Pairs
        </div>

        <div class="product-info">
          Quantity: 1
        </div>

        <img class="product-image" src="images/products/athletic-cotton-socks-6-pairs.jpg" />

        <div class="progress-labels-container">
          <div class="progress-label">
            Preparing
          </div>
          <div class="progress-label current-status">
            Shipped
          </div>
          <div class="progress-label">
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar"></div>
        </div>
      </div>
         </div>

        </>
    );
}  */

  import axios from 'axios';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { Header } from '../../components/Header.jsx';
import "./trackingPage.css";

const STEPS = ['Preparing', 'Shipped', 'Delivered'];

function getProgress(orderTimeMs, deliveryTimeMs) {
  const total = deliveryTimeMs - orderTimeMs;
  if (total <= 0) return 100;
  const elapsed = Date.now() - orderTimeMs;
  const percent = (elapsed / total) * 100;
  return Math.min(Math.max(percent, 0), 100);
}

function getStepIndex(progress) {
  if (progress >= 100) return 2;
  if (progress >= 33) return 1;
  return 0;
}

export function Tracking({ cart }) {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/orders?expand=products')
      .then((response) => {
        const found = response.data.find((item) => item.id === orderId);
        setOrder(found || null);
        setLoading(false);
      })
      .catch(() => {
        setOrder(null);
        setLoading(false);
      });
  }, [orderId]);

  if (loading) {
    return (
      <>
        <title>Tracking</title>
        <Header cart={cart} />
        <div className="tracking-page">
          <p className="tracking-message">Loading your order...</p>
        </div>
      </>
    );
  }

  if (!order) {
    return (
      <>
        <title>Tracking</title>
        <Header cart={cart} />
        <div className="tracking-page">
          <Link to="/orders" className="tracking-back">&larr; Back to orders</Link>
          <p className="tracking-message tracking-error">We could not find that order.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <title>Tracking</title>
      <Header cart={cart} />

      <div className="tracking-page">
        <Link to="/orders" className="tracking-back">&larr; View all orders</Link>

        <header className="tracking-header">
          <h1>Track your order</h1>
          <p className="tracking-order-id">Order #{order.id}</p>
          <p className="tracking-order-id">
            Placed on {dayjs(order.orderTimeMs).format('MMMM D, YYYY')}
          </p>
        </header>

        {order.products.map((orderProduct) => {
          const progress = getProgress(
            order.orderTimeMs,
            orderProduct.estimatedDeliveryTimeMs
          );
          const currentIndex = getStepIndex(progress);

          return (
            <section className="tracking-card" key={orderProduct.product.id}>
              <div className="tracking-item">
                <img
                  src={orderProduct.product.image}
                  alt={orderProduct.product.name}
                  className="tracking-item-image"
                />
                <div>
                  <strong>{orderProduct.product.name}</strong>
                  <p>Quantity: {orderProduct.quantity}</p>
                  <p>
                    Arriving on:{' '}
                    {dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                  </p>
                </div>
              </div>

              <div className="tracking-progress">
                <div className="tracking-line">
                  <div
                    className="tracking-line-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <ol className="tracking-steps">
                  {STEPS.map((label, index) => {
                    const state =
                      index < currentIndex
                        ? 'done'
                        : index === currentIndex
                        ? 'current'
                        : 'upcoming';
                    return (
                      <li key={label} className={`tracking-step ${state}`}>
                        <span className="tracking-dot">
                          {state === 'done' ? '✓' : index + 1}
                        </span>
                        <span className="tracking-step-label">{label}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
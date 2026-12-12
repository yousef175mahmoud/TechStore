import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { products } from '../data/products.js';
import { useStore } from '../store.js';
import { money, img, SHIPPING_FEE, FREE_SHIPPING_MIN } from '../utils.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import Empty from '../components/Empty.jsx';
import Field from '../components/Field.jsx';
import './CheckoutPage.css';

function CheckoutPage() {
  const { cart, setCart } = useStore();
  const navigate = useNavigate();
  const items = cart
    .map((x) => ({ ...x, product: products.find((p) => p.id === x.id) }))
    .filter((x) => x.product);
  const subtotal = items.reduce((n, x) => n + x.product.price * x.qty, 0);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const validate = (d) => {
    const e = {};
    if (!d.first.trim()) e.first = 'Please add your first name.';
    if (!d.last.trim()) e.last = 'Please add your last name.';
    if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = 'Enter a valid email address.';
    if (!d.address.trim()) e.address = 'Please add your street address.';
    if (!d.city.trim()) e.city = 'Please add your city.';
    if (!d.postal.trim()) e.postal = 'Please add your postal code.';
    return e;
  };
  const submit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const er = validate(d);
    setErrors(er);
    if (!Object.keys(er).length) {
      setDone(true);
      setCart([]);
    }
  };
  if (done)
    return (
      <section className="confirmation section">
        <span className="confirm-icon">
          <Check size={29} />
        </span>
        <span className="eyebrow">THAT’S A WRAP</span>
        <h1>
          Good things
          <br />
          <em>are on their way.</em>
        </h1>
        <p>
          Thanks for choosing TechStore. This is a simulated order confirmation for your
          front-end demo. No payment has been collected.
        </p>
        <Link to="/products" className="btn btn-dark">
          Back to the good stuff <ArrowRight size={17} />
        </Link>
      </section>
    );
  if (!items.length)
    return (
      <section className="section checkout-empty">
        <Breadcrumb items={[{ label: 'Checkout' }]} />
        <Empty
          title="Your bag is waiting."
          text="Add something good to your bag, then come back here."
          button="Explore products"
        />
      </section>
    );
  return (
    <>
      <div className="page-top checkout-top">
        <Breadcrumb items={[{ label: 'Your bag', to: '/cart' }, { label: 'Checkout' }]} />
        <div className="page-title-row">
          <div>
            <span className="eyebrow">JUST A FEW DETAILS</span>
            <h1>
              Let’s make
              <br />
              <em>it yours.</em>
            </h1>
          </div>
          <p>We’re almost there. This is the easy part.</p>
        </div>
      </div>
      <section className="checkout-section section">
        <form className="checkout-form" onSubmit={submit} noValidate>
          <div className="checkout-step">
            <span className="step-number">01</span>
            <div className="step-content">
              <span className="eyebrow">FIRST, THE IMPORTANT STUFF</span>
              <h2>How can we reach you?</h2>
              <div className="form-grid">
                <Field name="first" label="First name" error={errors.first} />
                <Field name="last" label="Last name" error={errors.last} />
                <Field
                  name="email"
                  label="Email address"
                  type="email"
                  error={errors.email}
                  wide
                />
              </div>
            </div>
          </div>
          <div className="checkout-step">
            <span className="step-number">02</span>
            <div className="step-content">
              <span className="eyebrow">WHERE SHOULD WE SEND IT?</span>
              <h2>Your shipping address</h2>
              <div className="form-grid">
                <Field
                  name="address"
                  label="Street address"
                  error={errors.address}
                  wide
                />
                <Field name="city" label="City" error={errors.city} />
                <Field name="postal" label="Postal code" error={errors.postal} />
                <Field name="country" label="Country" error={null} wide />
              </div>
            </div>
          </div>
          <div className="demo-notice">
            <ShieldCheck size={18} />
            <span>
              <strong>Just so you know.</strong> This is a front-end demo. No payment
              details are collected and no real order will be placed.
            </span>
          </div>
          <button className="btn btn-dark submit-order">
            Place demo order <ArrowRight size={17} />
          </button>
        </form>
        <aside className="order-card checkout-summary">
          <h3>Your good choices.</h3>
          {items.map(({ product: p, qty }) => (
            <div className="mini-item" key={p.id}>
              <img src={p.image} alt="" />
              <span>
                {p.name}
                <small>Qty {qty}</small>
              </span>
              <strong>{money(p.price * qty)}</strong>
            </div>
          ))}
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="free-shipping">
              {subtotal >= FREE_SHIPPING_MIN ? 'On us' : money(SHIPPING_FEE)}
            </span>
          </div>
          <div className="summary-row total-row">
            <strong>Total</strong>
            <strong>
              {money(subtotal + (subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE))}
            </strong>
          </div>
        </aside>
      </section>
    </>
  );
}

export default CheckoutPage;

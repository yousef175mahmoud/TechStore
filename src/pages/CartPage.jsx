import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, ShieldCheck } from 'lucide-react';
import { products } from '../data/products.js';
import { useStore } from '../store.js';
import { money, img, SHIPPING_FEE, FREE_SHIPPING_MIN } from '../utils.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import Empty from '../components/Empty.jsx';
import Newsletter from '../components/Newsletter.jsx';
import './CartPage.css';

function CartPage() {
  const { cart, change, remove } = useStore();
  const items = cart
    .map((x) => ({ ...x, product: products.find((p) => p.id === x.id) }))
    .filter((x) => x.product);
  const subtotal = items.reduce((n, x) => n + x.product.price * x.qty, 0);
  return (
    <>
      <div className="page-top">
        <Breadcrumb items={[{ label: 'Your bag' }]} />
        <div className="page-title-row">
          <div>
            <span className="eyebrow">THE GOOD STUFF, GATHERED</span>
            <h1>
              Your <em>bag.</em>
            </h1>
          </div>
          <p>A few thoughtful choices. Ready when you are.</p>
        </div>
      </div>
      <section className="cart-section section">
        {!items.length ? (
          <Empty
            title="A little empty in here."
            text="Your next favorite thing is just around the corner."
          />
        ) : (
          <>
            <div className="cart-layout">
              <div className="cart-items">
                <div className="cart-header">
                  <span>YOUR ITEMS ({items.reduce((a, x) => a + x.qty, 0)})</span>
                  <span>SUBTOTAL</span>
                </div>
                {items.map(({ product: p, qty }) => (
                  <div className="cart-item" key={p.id}>
                    <Link className="cart-thumb" to={'/products/' + p.id}>
                      <img src={p.image} alt={p.name} />
                    </Link>
                    <div className="cart-item-info">
                      <span className="eyebrow">
                        {p.brand} · {p.category}
                      </span>
                      <Link to={'/products/' + p.id} className="cart-item-name">
                        {p.name}
                      </Link>
                      <span className="cart-unit">{money(p.price)} each</span>
                      <div className="cart-item-actions">
                        <div className="quantity compact">
                          <button
                            onClick={() => (qty === 1 ? remove(p.id) : change(p.id, -1))}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{qty}</span>
                          <button
                            onClick={() => change(p.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button className="remove-link" onClick={() => remove(p.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                    <strong className="cart-item-total">{money(p.price * qty)}</strong>
                  </div>
                ))}
                <Link className="continue-link" to="/products">
                  <ArrowLeft size={16} /> Keep looking
                </Link>
              </div>
              <aside className="order-card">
                <h3>A little summary.</h3>
                <p className="order-subtitle">You have great taste.</p>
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
                <p className="tax-note">Taxes are sorted out at checkout.</p>
                <Link to="/checkout" className="btn btn-dark checkout-btn">
                  On to checkout <ArrowRight size={17} />
                </Link>
                <div className="safe-note">
                  <ShieldCheck size={16} /> A safe, simple checkout
                </div>
              </aside>
            </div>
          </>
        )}
      </section>
      <Newsletter />
    </>
  );
}

export default CartPage;

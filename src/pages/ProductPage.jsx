import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { products } from '../data/products.js';
import { useStore } from '../store.js';
import { money, fallback, img, FREE_SHIPPING_MIN } from '../utils.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Newsletter from '../components/Newsletter.jsx';
import SectionHead from '../components/SectionHead.jsx';
import './ProductPage.css';

function ProductPage() {
  const { id } = useParams();
  const p = products.find((x) => x.id === id);
  const { add, wishlist, toggle } = useStore();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');

  // Reset the quantity and tab when the user opens a different product.
  useEffect(() => {
    setQty(1);
    setTab('description');
  }, [id]);
  if (!p) return <NotFound />;
  const related = products
    .filter((x) => x.category === p.category && x.id !== p.id)
    .slice(0, 4);
  return (
    <>
      <div className="section product-detail">
        <Breadcrumb
          items={[
            { label: 'Shop', to: '/products' },
            { label: p.category, to: '/products?category=' + p.category },
            { label: p.name },
          ]}
        />
        <div className="detail-layout">
          <div className="detail-image-wrap">
            <span className="detail-label">
              A GOOD PICK <span>✳</span>
            </span>
            <img
              src={p.image}
              alt={p.name}
              onError={(e) => (e.currentTarget.src = fallback)}
            />
            <div className="image-caption">A closer look at the good stuff.</div>
          </div>
          <div className="detail-info">
            <span className="eyebrow">
              {p.brand.toUpperCase()} <span className="eyebrow-dot">·</span>{' '}
              {p.category.toUpperCase()}
            </span>
            <h1>{p.name}</h1>
            <div className="detail-rating">
              <span className="rating">
                <Star size={14} fill="currentColor" /> {p.rating}
              </span>
              <span>{p.reviews} thoughtful reviews</span>
            </div>
            <div className="detail-price">
              <strong>{money(p.price)}</strong>
              {p.oldPrice && (
                <>
                  <del>{money(p.oldPrice)}</del>
                  <span className="save-pill">
                    SAVE {Math.round((1 - p.price / p.oldPrice) * 100)}%
                  </span>
                </>
              )}
            </div>
            <p className="detail-intro">{p.description}</p>
            <div className="detail-benefit">
              <span>
                <Check size={15} /> In stock & ready to go
              </span>
              <span>
                <Truck size={16} /> Free shipping over ${FREE_SHIPPING_MIN}
              </span>
            </div>
            <div className="purchase-row">
              <div className="quantity">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">
                  <Plus size={15} />
                </button>
              </div>
              <button
                className="btn btn-dark add-cart-btn"
                onClick={() => add(p.id, qty)}
              >
                Add to bag — {money(p.price * qty)} <ShoppingBag size={17} />
              </button>
              <button
                className={'wish-large ' + (wishlist.includes(p.id) ? 'selected' : '')}
                onClick={() => toggle(p.id)}
                aria-label="Add to wishlist"
              >
                <Heart
                  size={19}
                  fill={wishlist.includes(p.id) ? 'currentColor' : 'none'}
                />
              </button>
            </div>
            <div className="detail-note">
              <span className="detail-note-icon">
                <ShieldCheck size={17} />
              </span>
              <p>
                <strong>Here for the long run.</strong>
                <br />
                30-day returns, two-year warranty, and real humans if you need a hand.
              </p>
              <ArrowUpRight size={15} />
            </div>
            <div className="detail-tabs">
              <button
                className={tab === 'description' ? 'active' : ''}
                onClick={() => setTab('description')}
              >
                The details
              </button>
              <button
                className={tab === 'shipping' ? 'active' : ''}
                onClick={() => setTab('shipping')}
              >
                Shipping & returns
              </button>
            </div>
            <p className="tab-copy">
              {tab === 'description'
                ? `${p.name} brings together thoughtful design, dependable performance, and the little details that make everyday use feel better.`
                : 'Complimentary tracked shipping on orders over $100. Not quite right? Send it back in 30 days, hassle-free.'}
            </p>
          </div>
        </div>
      </div>
      <section className="section related-section">
        <SectionHead
          eyebrow="MORE GOOD THINGS"
          title={
            <>
              You might like <em>these, too.</em>
            </>
          }
          link="Explore all products"
          to="/products"
        />
        <ProductGrid items={related} promo />
      </section>
      <Newsletter />
    </>
  );
}

export default ProductPage;

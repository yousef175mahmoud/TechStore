import { products } from '../data/products.js';
import { useStore } from '../store.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Empty from '../components/Empty.jsx';
import Newsletter from '../components/Newsletter.jsx';
import './WishlistPage.css';

function WishlistPage() {
  const { wishlist, toggle, add } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));
  return (
    <>
      <div className="page-top">
        <Breadcrumb items={[{ label: 'Your wishlist' }]} />
        <div className="page-title-row">
          <div>
            <span className="eyebrow">THE ONES THAT STAY ON YOUR MIND</span>
            <h1>
              Good things,
              <br />
              <em>saved for later.</em>
            </h1>
          </div>
          <p>
            Your little collection of things you love. Keep dreaming, or make one yours.
          </p>
        </div>
      </div>
      <section className="section wishlist-section">
        {saved.length ? (
          <ProductGrid items={saved} promo />
        ) : (
          <Empty
            title="Nothing saved just yet."
            text="When something catches your eye, tap the little heart. We’ll keep it here."
            button="Find your favorites"
            to="/products"
          />
        )}
      </section>
      <Newsletter />
    </>
  );
}

export default WishlistPage;

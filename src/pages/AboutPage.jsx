import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products } from '../data/products.js';
import { img } from '../utils.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import Newsletter from '../components/Newsletter.jsx';
import './AboutPage.css';

function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <Breadcrumb items={[{ label: 'Our story' }]} />
        <span className="eyebrow">A LITTLE ABOUT US</span>
        <h1>
          More meaning.
          <br />
          <em>Less noise.</em>
        </h1>
        <p>
          We believe the right technology doesn’t ask for your attention. It gives you
          more room for the things that deserve it.
        </p>
        <div className="about-hero-image">
          <img
            src={img('photo-1521737711867-e3b97375f902', 1400)}
            alt="A team sharing ideas around a table"
          />
          <span>GOOD IDEAS, BETTER TOGETHER.</span>
        </div>
      </section>
      <section className="about-story section">
        <div className="about-story-label">
          <span className="eyebrow">WHY WE’RE HERE</span>
          <span className="story-flower">✳</span>
        </div>
        <div>
          <h2>
            Not another store.
            <br />A little <em>more thoughtful.</em>
          </h2>
          <p>
            We started TechStore with a simple question: what if shopping for technology
            felt less like homework?
          </p>
          <p>
            So we made a quieter corner of the internet. A place where every product earns
            its place, advice comes from real people, and the best choice is the one that
            fits your life.
          </p>
          <p>
            We’re a small team with a big appreciation for things made well. We think the
            best tech gives you time back. We think buying less, but buying well, is a
            good feeling. And we think caring about the details is always worth it.
          </p>
          <Link to="/products" className="btn btn-dark">
            Find your thing <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="values-section">
        <span className="eyebrow">A FEW THINGS WE HOLD CLOSE</span>
        <h2>
          Good values.
          <br />
          <em>Everyday choices.</em>
        </h2>
        <div className="values-grid">
          <div>
            <span>01</span>
            <h3>Intentional by nature.</h3>
            <p>
              We choose every brand and product with care. If it’s on our shelves, there’s
              a reason.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>People come first.</h3>
            <p>
              Friendly, honest help from people who love a good recommendation. No
              scripts, no fuss.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Good goes further.</h3>
            <p>
              We make a point to work with makers and partners who care about what comes
              next.
            </p>
          </div>
        </div>
      </section>
      <div className="about-bottom-quote">
        <span className="quote-mark">“</span>
        <blockquote>
          The right tool doesn’t change what you do. It gives you more room to do it.
        </blockquote>
        <span className="eyebrow">THE TECHSTORE THING</span>
      </div>
      <Newsletter />
    </>
  );
}

export default AboutPage;

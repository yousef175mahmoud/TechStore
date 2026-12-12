import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ShoppingBag, Truck } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import Newsletter from '../components/Newsletter.jsx';
import Field from '../components/Field.jsx';
import './ContactPage.css';

function ContactPage() {
  const [done, setDone] = useState(false);
  return (
    <>
      <div className="page-top contact-top">
        <Breadcrumb items={[{ label: 'Get in touch' }]} />
        <div className="page-title-row">
          <div>
            <span className="eyebrow">REAL HUMANS, RIGHT HERE</span>
            <h1>
              We’d love to
              <br />
              <em>hear from you.</em>
            </h1>
          </div>
          <p>
            A product question, a little feedback, or just want to say hi? We’re all ears.
          </p>
        </div>
      </div>
      <section className="contact-section section">
        <div className="contact-info">
          <span className="eyebrow">COME ON IN</span>
          <h2>
            Good conversation
            <br />
            <em>starts here.</em>
          </h2>
          <p>
            We’re a small team, and actual humans read every note. We’ll get back to you
            within one business day.
          </p>
          <div className="contact-detail">
            <span className="contact-icon">
              <ArrowUpRight size={17} />
            </span>
            <span>
              EMAIL US<a href="mailto:hello@techstore.example">hello@techstore.example</a>
            </span>
          </div>
          <div className="contact-detail">
            <span className="contact-icon">
              <ShoppingBag size={17} />
            </span>
            <span>
              COME BY<small>42 Good Things Lane, Portland, OR 97201</small>
            </span>
          </div>
          <div className="contact-detail">
            <span className="contact-icon">
              <Truck size={17} />
            </span>
            <span>
              OUR HOURS<small>Mon–Fri, 9am–5pm Pacific</small>
            </span>
          </div>
        </div>
        <div className="contact-form-wrap">
          {done ? (
            <div className="form-success">
              <span>
                <Check size={22} />
              </span>
              <h3>Well, this is nice.</h3>
              <p>Your note is ready to find us. Thanks for reaching out.</p>
              <button className="text-link" onClick={() => setDone(false)}>
                Write another note <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (e.currentTarget.reportValidity()) setDone(true);
              }}
            >
              <span className="eyebrow">SEND A LITTLE NOTE</span>
              <div className="form-grid">
                <Field name="name" label="Your name" />
                <Field name="email" type="email" label="Email address" />
                <label className="form-field wide">
                  <span>What’s on your mind?</span>
                  <select required defaultValue="">
                    <option value="" disabled>
                      Choose a topic
                    </option>
                    <option>Product question</option>
                    <option>Order help</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label className="form-field wide">
                  <span>Your message</span>
                  <textarea
                    required
                    minLength="10"
                    rows="5"
                    placeholder="We’re listening…"
                  />
                </label>
              </div>
              <button className="btn btn-dark">
                Send your note <ArrowRight size={17} />
              </button>
              <small className="privacy-note">
                We’ll only use your email to reply. Promise.
              </small>
            </form>
          )}
        </div>
      </section>
      <Newsletter />
    </>
  );
}

export default ContactPage;

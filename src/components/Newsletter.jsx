import { useState } from 'react';
import newsletterBg from '../assets/imgs/newsletter-bg.webp';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// This is a fan-made demo with no mailing list behind it, and the form says so.
const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [isDone, setIsDone] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (emailPattern.test(email)) {
      setIsDone(true);
    } else {
      setIsEmailValid(false);
    }
  };

  return (
    <section id="newsletter" className="section newsletter">
      <div className="newsletter-bg" style={{ backgroundImage: `url(${newsletterBg})` }} data-progress="viewport" />
      <div className="container newsletter-inner">
        <p className="eyebrow" data-reveal>07 / Stay close</p>
        <h2 className="section-title" data-reveal style={{ '--d': '80ms' }}>Never miss a lap</h2>
        <p className="section-sub" data-reveal style={{ '--d': '160ms' }}>
          Race reports, car updates and behind-the-scenes stories from Brackley and Brixworth,
          straight to your inbox.
        </p>

        {!isDone ? (
          <>
            <form className="newsletter-form" onSubmit={handleSubmit} noValidate data-reveal style={{ '--d': '240ms' }}>
              <div className={`form-group ${!isEmailValid ? 'error' : ''}`}>
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setIsEmailValid(true);
                  }}
                  className={!isEmailValid ? 'invalid' : ''}
                  aria-invalid={!isEmailValid}
                />
                {!isEmailValid && <p className="error-message">Please enter a valid email address.</p>}
              </div>
              <button type="submit" className="btn">Subscribe</button>
            </form>
            <p className="form-note">Demo form on a fan-made page: your email is not sent or saved.</p>
          </>
        ) : (
          <div className="success-message" role="status">
            <p>That address looks right. This is a demo, so nothing was sent or saved.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Newsletter;

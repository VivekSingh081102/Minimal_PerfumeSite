import { useState, useEffect, useRef } from 'react';

function PromoBanner() {
  const sectionRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 24 * 60 * 60));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <section className="promo-banner reveal" ref={sectionRef}>
      <div className="promo-content">
        <div className="eyebrow">Limited Time Offer</div>
        <h2 className="serif">First Order Discount</h2>
        <p className="promo-subtext">Use code SCENT25 at checkout for 25% off your first purchase</p>
        <button className="btn-primary">Shop Now</button>
      </div>
      <div className="countdown">
        <div className="countdown-unit">
          <div className="countdown-number serif">{String(hours).padStart(2, '0')}</div>
          <div className="countdown-label">Hours</div>
        </div>
        <div className="countdown-divider">:</div>
        <div className="countdown-unit">
          <div className="countdown-number serif">{String(minutes).padStart(2, '0')}</div>
          <div className="countdown-label">Minutes</div>
        </div>
        <div className="countdown-divider">:</div>
        <div className="countdown-unit">
          <div className="countdown-number serif">{String(seconds).padStart(2, '0')}</div>
          <div className="countdown-label">Seconds</div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;

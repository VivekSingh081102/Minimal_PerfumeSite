import { useEffect, useRef } from 'react';
import { testimonials } from '../data/products';

function Testimonials() {
  const sectionRef = useRef(null);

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

  return (
    <section className="testimonials reveal" ref={sectionRef}>
      <div className="section-header">
        <div className="section-title-group">
          <div className="eyebrow">Reviews</div>
          <h2 className="section-title serif">What Our Clients Say</h2>
        </div>
      </div>
      <div className="testimonials-grid">
        {testimonials.slice(0, 3).map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-rating">{'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}</div>
            <p className="testimonial-quote serif">{testimonial.quote}</p>
            <div className="testimonial-author">{testimonial.author} {testimonial.verified && '✓'}</div>
            <div className="testimonial-product">{testimonial.product}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;

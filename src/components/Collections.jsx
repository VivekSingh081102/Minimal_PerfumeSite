import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { collections } from '../data/products';

function Collections() {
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
    <section id="collections" className="reveal" ref={sectionRef}>
      <div className="section-header">
        <div className="section-title-group">
          <div className="eyebrow">Explore</div>
          <h2 className="section-title serif">Collections</h2>
        </div>
        <a href="#" className="view-all">View All</a>
      </div>
      <div className="collections-grid">
        {collections.map(collection => (
          <Link 
            key={collection.name} 
            to={`/collection/${collection.name.toLowerCase()}`}
            className="collection-card"
          >
            <div className="collection-ghost serif">{collection.name.toUpperCase()}</div>
            <div className="collection-info">
              <div className="collection-divider"></div>
              <div className="collection-count">{collection.count} Fragrances</div>
              <h3 className="collection-name serif">{collection.name}</h3>
              <div className="collection-link">Explore →</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Collections;

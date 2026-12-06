import { useEffect, useRef } from 'react';

function BrandStory() {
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
    <section className="brand-story reveal" ref={sectionRef}>
      <div className="brand-image">
        <img src="/bottle.png" alt="SCÊNT-RÍX" />
      </div>
      <div className="brand-content">
        <div className="eyebrow">Our Story</div>
        <h2 className="serif">Crafted with Passion</h2>
        <p className="brand-text">
          Founded in the heart of Grasse, France, SCÊNT-RÍX represents the pinnacle of 
          perfumery artistry. Each fragrance is meticulously crafted using the finest 
          ingredients sourced from around the world, blended by master perfumers with 
          decades of experience.
        </p>
        <p className="brand-text">
          Our commitment to excellence extends beyond the bottle. We believe in sustainable 
          practices, ethical sourcing, and creating scents that tell a story. Every SCÊNT-RÍX 
          fragrance is a journey, an emotion, a memory waiting to be made.
        </p>
        <p className="brand-signature serif">— The Art of Fine Fragrance</p>
        <button className="btn-primary">Discover More</button>
      </div>
    </section>
  );
}

export default BrandStory;

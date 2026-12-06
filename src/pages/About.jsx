function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-content">
          <div className="eyebrow">Our Story</div>
          <h1 className="serif">The Art of Fine Fragrance</h1>
          <p>Crafting luxury perfumes since 1985</p>
        </div>
      </div>

      <section className="about-content">
        <div className="about-section">
          <div className="about-text">
            <h2 className="serif">Founded in Grasse, France</h2>
            <p>
              SCÊNT-RÍX was born in the heart of Grasse, the perfume capital of the world. 
              Our founder, Master Perfumer Jean-Claude Moreau, dedicated his life to creating 
              fragrances that tell stories and evoke emotions.
            </p>
            <p>
              Each SCÊNT-RÍX fragrance is a masterpiece, meticulously crafted using the finest 
              ingredients sourced from around the globe. From Bulgarian rose to Indonesian oud, 
              we spare no expense in our pursuit of olfactory perfection.
            </p>
          </div>
          <div className="about-image">
            <img src="./bottle.png" alt="SCÊNT-RÍX" />
          </div>
        </div>

        <div className="about-section reverse">
          <div className="about-image">
            <img src="/bottle.png" alt="Craftsmanship" />
          </div>
          <div className="about-text">
            <h2 className="serif">Master Craftsmanship</h2>
            <p>
              Our perfumers train for decades to master their craft. Each fragrance undergoes 
              hundreds of iterations before it reaches your hands. We believe in the slow art 
              of perfumery, where patience and precision create timeless scents.
            </p>
            <p>
              Every bottle is hand-inspected and individually numbered, ensuring that you receive 
              nothing but the finest quality. This is not just perfume—it's wearable art.
            </p>
          </div>
        </div>

        <div className="about-values">
          <h2 className="serif">Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Quality</h3>
              <p>Only the finest ingredients make it into our bottles. No compromises.</p>
            </div>
            <div className="value-card">
              <h3>Sustainability</h3>
              <p>We source ethically and work with sustainable farming practices.</p>
            </div>
            <div className="value-card">
              <h3>Artistry</h3>
              <p>Each fragrance is a work of art, crafted by master perfumers.</p>
            </div>
            <div className="value-card">
              <h3>Heritage</h3>
              <p>Honoring centuries of French perfumery tradition.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

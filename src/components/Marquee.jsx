function Marquee() {
  const items = [
    'Noir Élégance', 'Velvet Rose', 'Citrus Dawn', 
    'Midnight Oud', 'Amber Mystique', 'Jasmine Noir'
  ];

  return (
    <div className="marquee">
      <div className="marquee-content">
        {[...items, ...items].map((item, index) => (
          <span key={index} className="marquee-item">{item}</span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;

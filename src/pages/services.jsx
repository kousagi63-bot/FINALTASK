export default function Services() {
  const services = [
    "Pet Grooming",
    "Pet Adoption",
    "Pet Food & Accessories",
    "Pet Health Care",
    
  ];
 
  return (
    <section className="section">
      <h1>Our Services</h1>
 
      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            {service}
          </div>
        ))}
      </div>
    </section>
  );
}
 
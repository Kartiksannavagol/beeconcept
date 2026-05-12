const logos = [1, 2, 3, 4, 5, 6, 7, 8];

export default function Clients() {
  return (
    <section className="clients-section" id="clients">
      <div className="clients-container">
        <h5>• Our Client</h5>
        <h2>
          Brands that<br />
          trust Us
        </h2>
      </div>

      <div className="logo-slider">
        <div className="logo-track">
          {logos.map(n => (
            <img key={`a-${n}`} src={`/assets/clients/logo${n}.png`} alt={`Client ${n}`} />
          ))}
          {logos.map(n => (
            <img key={`b-${n}`} src={`/assets/clients/logo${n}.png`} alt={`Client ${n}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

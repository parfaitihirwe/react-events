import parfaitPhoto from "../images/A.png";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <h1>Ihirwe Parfait</h1>
        <p>
          Hi, I'm Parfait, an IT student passionate about web development
          and system design. I specialize in creating simple, functional,
          and user-friendly digital solutions.
        </p>
        <button className="hero-btn">Let's get started →</button>
      </div>
      <div className="hero-image">
        <img src={parfaitPhoto} alt="Parfait" />
      </div>
    </section>
  );
}
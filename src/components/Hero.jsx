import "../styles/hero.css";
import heroImg from "../assets/hero-img.png";
export default function Hero() {
  return (
    <section className="section hero" id="about">
      <div className="container hero-inner">
        <div className="hero-left">
          <h1>
            Crafting Spaces, <br />
            Blending Style & Function
          </h1>
          <p className="muted">
            We design beautiful functional spaces for homes and offices.
          </p>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <img src={heroImg} alt="Hero section" className="hero-img" />
          </div>
        </div>


      </div>
    </section>
  );
}

import "./Hero.css";

function Hero() {
  return (
   <section className="hero" id="home">
      <div className="hero-content">
        <h1>
          Hi, I'm <span>Aiman</span> 👋
        </h1>

        <p>
          Frontend Developer • React Developer <br />
          I build modern & responsive web applications
        </p>

        <div className="hero-buttons">
<div className="hero-buttons">
  <a href="#projects">
    <button className="primary">View My Work</button>
  </a>

  <a href="#contact">
    <button className="secondary">Contact Me</button>
  </a>
</div>

        </div>
      </div>
    </section>
  );
}

export default Hero;

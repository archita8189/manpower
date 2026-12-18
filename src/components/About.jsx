
function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837"
          alt="Industrial workforce"
        />

        <div className="about-image-label">
          <span>ASHRA</span>
          <p>WORKFORCE SOLUTIONS</p>
        </div>
      </div>

      <div className="about-content">

        <p className="about-tag">ABOUT AASHRA</p>

        <h2>
          People Power
          <span> Progress.</span>
        </h2>

        <p className="about-description">
          At Aashra Manpower Solutions, we believe
          the right workforce is the foundation of
          every successful business.
        </p>

        <p className="about-description">
          We focus on providing dependable manpower
          solutions for industrial, manufacturing
          and warehouse operations.
        </p>

        <div className="about-highlight">
          <span>OUR APPROACH</span>
          <h3>People first. Operations stronger.</h3>
        </div>

        <a href="#contact" className="about-btn">
          GET IN TOUCH ↗
        </a>

      </div>

    </section>
  );
}

export default About;

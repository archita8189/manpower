
function Services() {
  const services = [
    {
      number: "01",
      title: "Industrial & Factory Manpower",
      description:
        "Reliable workforce solutions for manufacturing plants, factories and industrial operations.",
      icon: "⚙"
    },
    {
      number: "02",
      title: "Warehouse & Logistics Staff",
      description:
        "Dependable manpower for warehouse operations, inventory handling and logistics.",
      icon: "▣"
    },
    {
      number: "03",
      title: "Payroll Management",
      description:
        "Efficient payroll and workforce administration support for growing businesses.",
      icon: "↗"
    }
  ];

  return (
    <section className="services" id="services">

      <div className="services-heading">
        <p className="services-tag">WHAT WE DO</p>

        <h2>
          Workforce Solutions
          <span> That Work.</span>
        </h2>

        <p>
          The right people and dependable support
          to keep your business moving forward.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.number}>

            <div className="service-top">
              <span>{service.number}</span>
              <span className="service-icon">
                {service.icon}
              </span>
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <a href="#contact">
              DISCOVER MORE ↗
            </a>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Services;

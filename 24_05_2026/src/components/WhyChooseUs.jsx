const WhyChooseUs = () => {

  const features = [
    "Premium Event Planning",
    "Creative Team Experience",
    "Elegant Decoration Concepts",
  ];

  return (
    <section className="section">

      <h2 className="section-title">
        Why Choose Us?
      </h2>

      <div className="feature-container">

        {
          features.map((feature, index) => (
            <div className="feature-card" key={index}>

              <h3>{feature}</h3>

              <p>
                We create premium experiences with
                attention to detail and creative execution.
              </p>

            </div>
          ))
        }

      </div>

    </section>
  );

};

export default WhyChooseUs;
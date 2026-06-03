const Process = () => {

  const steps = [
    "Consultation",
    "Planning",
    "Execution",
    "Celebration",
  ];

  return (
    <section className="section">

      <h2 className="section-title">
        How We Operate
      </h2>

      <div className="process-container">

        {
          steps.map((step, index) => (
            <div className="process-card" key={index}>

              <h1>0{index + 1}</h1>

              <h3>{step}</h3>

            </div>
          ))
        }

      </div>

    </section>
  );

};

export default Process;
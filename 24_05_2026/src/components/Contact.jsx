const Contact = () => {

  return (
    <section className="section">

      <h2 className="section-title">
        Contact Us
      </h2>

      <div className="contact-box">

        <input
          type="text"
          placeholder="Enter your name"
        />

        <input
          type="email"
          placeholder="Enter your email"
        />

        <textarea
          rows="5"
          placeholder="Enter your message"
        ></textarea>

        <button>
          Send Message
        </button>

      </div>

    </section>
  );

};

export default Contact;
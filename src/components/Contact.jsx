export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <p>Have a project or internship opportunity? Let’s connect.</p>

      <div className="contact-box">
        <p>Email: jsmidhun8@gmail.com</p>
        <p>
          GitHub:{" "}
          <a href="https://github.com/midhun-lang" target="_blank">
            github.com/midhun-lang
          </a>
        </p>
      </div>

      <form>
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
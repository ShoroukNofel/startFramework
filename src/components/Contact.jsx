import './Contact.css'  

export default function Contact() {
  return (
    <section className="contact">
      <div className="container">
        <h2 className="title">CONTACT SECTION</h2>

        <div className="line">
          <span className="star">★</span>
        </div>

      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
  <label>
    Name:
    <input type="text" placeholder="Your Name" required />
  </label>

  

  <label>
    Email:
    <input type="email" placeholder="Your Email" required />
  </label>

  

  <label>
    Password:
    <input type="password" placeholder="Your Password" required />
  </label>

  
  

  <button type="submit">Send Message</button>
</form>

      </div>
    </section>
  )
}

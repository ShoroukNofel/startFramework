import './About.css'

export default function About() {
  return (
    <section className="about">
      <div className="container">
        <h2 className="title">ABOUT COMPONENT</h2>

        <div className="line">
          <span className="star">★</span>
        </div>

        <div className="about-content">
          <p>
            Freelancer is a free Bootstrap theme created by Route. The download includes the complete source files
            including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
          </p>
          <p>
            You can create your own custom portfolio or landing page using this template and customize it however you like. It’s perfect for developers, designers, and freelancers.
          </p>
        </div>
      </div>
    </section>
  )
}

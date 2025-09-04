import avatar from '../assets/avatar.svg' 

export default function Home() {
  return (
    <section className="home">
      <div className="container">
        <img src={avatar} alt="avatar" className="avatar" />
        <h1>START FRAMEWORK</h1>
        <div className="line">
          <span className="star">★</span>
        </div>
        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </section>
  )
}

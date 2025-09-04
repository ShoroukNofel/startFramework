import './Portfolio.css'
import { useState } from 'react'

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    '/images/port2.png',
    '/images/port3.png',
    '/images/port.png',
    '/images/port.png',
    '/images/port2.png',
    '/images/port3.png',
  ]

  return (
    <section className="Portfolio">
      <div className="container">
        <h2 className="title">PORTFOLIO COMPONENT</h2>

        <div className="line">
          <span className="star">★</span>
        </div>

        <div className="grid">
          {images.map((src, index) => (
            <div className="item" key={index} onClick={() => setSelectedImage(src)}>
              <img src={src} alt={`portfolio ${index}`} />
              <div className="overlay">
                <span>+</span>
              </div>
            </div>
          ))}
        </div>

        
        {selectedImage && (
          <div className="modal" onClick={() => setSelectedImage(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <span className="close" onClick={() => setSelectedImage(null)}>&times;</span>
              <img src={selectedImage} alt="selected" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

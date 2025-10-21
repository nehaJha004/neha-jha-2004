import React from 'react'
import './Card.css'

function Card({title,image,link}) {
  return (
    <div className='card'>
      <h1>{title}</h1>
      <div className="hoverCard">
        <a href={link} target="_blank" rel="noopener noreferrer">
            <img src={image} alt="clickable" style={{ cursor: "pointer" }} />
          </a>
      </div>
    </div>
  )
}

export default Card

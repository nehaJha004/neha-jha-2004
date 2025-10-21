import React from 'react'
import { FaMapMarkerAlt } from 'react-icons/fa';
import './contact.css'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
function Contact() {
  useGSAP(() => {
    gsap.from(".rightContact", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightContact",
        scroll: "body",
        scrub: 2,
        markers: false,
        start: "top 80%",
        end: "top 30%"
      }
    })
    
    
  })
  return (
    <div id='contact'>
      <div className="leftContact">
        <div className="details">
          <i className="fa-solid fa-envelope"></i>
          <div className="topic">Email</div>
          <div className="text-one"><a href="jhan06166@gmail.com">Click here to connect.</a></div>
        </div>
        <div className="details">
          <i className="fa-brands fa-linkedin"></i>
          <div className="topic">LinkedIn</div>
          <div className="text-one"><a href="https://www.linkedin.com/in/neha-jha-033071289/">Click here to connect.</a></div>
        </div>
        <div className="details">
          <i className="fa-brands fa-square-instagram"></i>
          <div className="topic">Instagram</div>
          <div className="text-one"><a href="https://www.instagram.com/_nehajha.__/?hl=en">Click here to connect.</a></div>
        </div>
        <div className="details">
          <i className="fa-brands fa-github"></i>
          <div className="topic">GitHub</div>
          <div className="text-one"><a href="https://github.com/nehaJha004">Click here to connect.</a></div>
        </div>
      </div>
      <div className="rightContact">
        <form action="https://formspree.io/f/xkgqedqn" method='POST'>
          <input name='Username' type="text" placeholder='Name' />
          <input name='Email' type="email" placeholder='Email' />
          <textarea name="message" id="textarea" placeholder='message me'></textarea>
          <input type="submit" id='btn' value="Submit" />
        </form>
      </div>
    </div>
  )
}

export default Contact

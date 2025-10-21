import React from 'react'
import './Projects.css'
import Card from '../Card/Card'
import link from '../../assets/link.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
function Projects() {
    useGSAP(()=> {
    gsap.from("#head",{
            y:100,
            duration:1.5,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:"#head",
                scroll: "body",
                scrub:2,
                markers:false,
                start: "top 80%",
                end: "top 30%"
            }
        })
    })
  return (
    <div id='projects'>
       
      <h1 id='head'>MY PROJECTS</h1>
      <div className="slider">
        <Card title={"ShopEasy Platform"} image={link} link={"https://shop-easy-4as1.vercel.app/"}/>
        <Card title={"Online Code Editor"} image={link} link={"https://github.com/nehaJha004/Online-Code-Editor"}/>
        <Card title={"QuickMath AI"} image={link} link={"https://quickmath-ai.onrender.com/"}/>
        <Card title={"Todo List"} image={link} link={"https://nehajha004.github.io/TodosList/"}/>
        <Card title={"Weather App"} image={link} link={"https://github.com/nehaJha004/Weather_App"}/>
        <Card title={"Landing Page"} image={link} link={"https://nehajha004.github.io/Landing-Page/"}/>
        <Card title={"Portfolio"} image={link} link={"https://nehajha004.github.io/"}/>
      </div>
      
    </div>
  )
}

export default Projects
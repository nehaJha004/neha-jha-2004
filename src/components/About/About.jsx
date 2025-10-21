import React from 'react'
import './About.css'
import Card from '../Card/Card'
import mern from '../../assets/mern.png'
import java from '../../assets/java.png'    
import dsa from '../../assets/dsa.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
function About() {
    useGSAP(()=> {
        gsap.from(".circle",{
            x:-100,
            duration:0.8,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".circle",
                scroll: "body",
                scrub:2,
                markers:false,
                start: "top 60%",
                end: "top 30%"
            }
        })
        gsap.from(".line",{
            x:-100,
            duration:1.5,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".line",
                scroll: "body",
                scrub:2,
                markers:false,
                start: "top 60%",
                end: "top 30%"
            }
        })
        gsap.from(".aboutDetails h1",{
            x:-100,
            duration:1.5,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".aboutDetails h1",
                scroll: "body",
                scrub:2,
                markers:false,
                start: "top 60%",
                end: "top 30%"
            }
        })
        gsap.from(".aboutDetails li",{
            y:100,
            duration:1.5,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".aboutDetails li",
                scroll: "body",
                scrub:2,
                markers:false,
                start: "top 60%",
                end: "top 30%"
            }
        })
        gsap.from(".rightAbout",{
            x:100,
            duration:1.5,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".rightAbout",
                scroll: "body",
                scrub:2,
                markers:false,
                start: "top 60%",
                end: "top 30%"
            }
        })
    })
  return (
    <div id='about'>
       <div className="leftAbout">
            <div className="circle-line">
                <div className="circle"></div>
                <div className="line"></div>
                <div className="circle"></div>
                <div className="line"></div>
                <div className="circle"></div>
            </div>
            <div className="aboutDetails">
                <div className="personal-info">
                    <h1>Personal Info</h1>
                    <ul>
                        <li><span>NAME</span> : NEHA KUMARI JHA </li>
                        <li><span>GENDER</span> : FEMALE </li>
                        <li><span>LANGUAGE KNOWN</span> : HINDI,ENGLISH,BENGALI </li>
                    </ul>
                </div>
                <div className="education">
                    <h1>Education</h1>
                    <ul>
                        <li><span>DEGREE</span> : BTECH</li>
                        <li><span>BRANCH</span> : COMPUTER SCIENCE & ENGINEERING</li>
                        <li><span>CGPA</span> : 8.54</li>
                    </ul>
                </div>
                <div className="skills">
                    <h1>Skills</h1>
                    <ul>
                        <li>MERN STACK</li>
                        <li>JAVA/PYTHON</li>
                        <li>DSA</li>
                    </ul>
                </div>
            </div>
       </div>
       <div className="rightAbout">
            <Card title="MERN STACK DEVELOPMENT" image={mern}/> 
            <Card title="JAVA" image={java}/> 
            <Card title="DSA in JAVA" image={dsa}/>     
        </div>
    </div>
  )
}

export default About

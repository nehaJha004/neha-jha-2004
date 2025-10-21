import React from 'react';
import './Home.css';
import { Link } from "react-scroll";
import me from '../../assets/me.png';
import { Typewriter } from 'react-simple-typewriter';
import { useGSAP } from '@gsap/react';
import gsap from "gsap";
function Home() {
  useGSAP(()=>{
    let tl1=gsap.timeline();
    tl1.from(".line1",{
      y:80,
      duration:1,
      opacity:0,
    })
    tl1.from(".line2",{
      y:80,
      duration:1,
      opacity:0,
    })
    tl1.from(".line3",{
      y:80,
      duration:1,
      opacity:0,
    })
    tl1.from(".rightHome img",{
      x:200,
      duration:1,
      opacity:0,
    })
  })
  return (
    <div id='home'>
      <div className='leftHome'>
        <div className='homedetails'>
          <div className='line1'>I'M</div>
          <div className='line2'>NEHA JHA</div>
          <div className='line3'>
            <Typewriter
                words={['WEB DESIGNER', 'FRONTEND DEVELOPER', 'SOFTWARE DEVELOPER']}
                loop
                cursor
                cursorStyle='|'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
            />
          </div>
          <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500}>
          <button>CONTACT ME</button>
          </Link>
        </div>
      </div>
      <div className='rightHome'>
        <img src={me} alt='Neha' />
      </div>
    </div>
  );
}

export default Home;

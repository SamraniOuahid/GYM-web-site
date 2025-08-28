import React from 'react'
import aboutimage from '../images/about.png'
function About() {
  return (
    <div id='about'>
      <div className="about-image">
        <img src={aboutimage} alt="" />
    </div>  
    <div className="about-text">
      <h1>LEAERN MORE ABOUT US</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat velit deserunt maxime reprehenderit est laborum expedita cumque sint inventore, ad corrupti iusto explicabo rem? Temporibus?</p>
      <button>READ MORE</button>
    </div>
    </div>
  )
}

export default About
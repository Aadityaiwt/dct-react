import React from 'react'
import Header from '../Components/Header'
import './CSS/Home.css'
import MyButtons from '../Components/MyButtons'
import { Check } from 'lucide-react';

const Home = () => {
  const handleClick = () =>{
    alert("Hello")
  }
  return (
    <>
    
      <Header />
      {/* hero section start */}

      <div className="hero-outer">
        <div className="hero-text">
          <span>Empowring Knowledge. Shaping the future</span>
          <p>Advance your Epsilon journey through accredited online programs designed by leading educators. Learn anywhere. Achieve more.</p>
          <div className="btn-outer">
          <MyButtons
           text ="Apply for Admission" 
           handleClick={handleClick}
           style={{bg:"red",hoverBg:"white", color: "white", hoverColor: "red", border: "none"}}
           />

          <MyButtons
           text ="Explore Programs" 
           handleClick={handleClick}
           style={{bg:"transparent",hoverBg:"red", color: "white", hoverColor: "white", border: "1px solid white"}}
           />
          </div>
        </div>
        <div className="hero-image-outer">
          <div className="counter-img">
            <img src="/Images/counter-img.webp" alt="counter-img" />
          </div>
          <div className="back-side">
            <div className="circle-div"></div>
            <img src="/Images/hero-image.webp" alt="" className='hero-image'/>
          </div>
        </div>
      </div>

      {/* About Section start */}

      <div className="about-section-outer">
      <div className="about-section-img">
        <img src="Images/new-about.webp" alt="new-About-img" />
      </div>
      <div className="about-section-text">
        <p className='about-text-head'>ABOUT US</p>
        <h1>Where Knowledge Meets <br /> Application</h1>
        <p>At Epsilon, we believe meaningful education comes from applying theory to <br /> practice.</p>
        <p>Our mission is to bridge academic rigor with practical relevance - guided by <br /> expert faculty, research-backed curriculum, and global learning standards.</p>
        <p className='p-tic'><Check className='tic'/>Accredited Online Programs</p>
        <p className='p-tic'><Check className='tic'/>Expert Faculty & Mentors</p>
        <p className='p-tic'><Check className='tic'/>Career & Research Development</p>
        <p className='p-tic'><Check className='tic'/>Project-Based Learning</p>
      </div>
      </div>

    </>
  )
}

export default Home

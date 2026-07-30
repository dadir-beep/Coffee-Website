import React from 'react'
import './About.css'
import about from '../../assets/about.png'


const About = () => {
  return (
    <div className='about-page' id='about'>
      <div className='col-md-12'>
        <h1 className='about-title'><span className='about-only'>ABOUT</span> US</h1>

        <div className='container'>
          <div className="row">
            <div className="col-md-6">
              <img src={about} alt="" className='about-image' />
            </div>
            <div className="col-md-6">
              <div className='about-text'>
                <h2>What Makes Our Coffee Special?</h2>
                <p>Coffee is more than just a drink; it's a way of life. With its rich aroma and robust flavor, coffee has been a daily ritual for millions of people around the world for centuries. From the  exotic blends of South America to the bold flavors of Africa, coffee has a diverse range of tastes and styles to suit every palate.</p>
                <p>Whether you're a coffee connoisseur or just starting your journey into the  world of coffee, we have something for everyone. Our website is designed  to offer an immersive and interactive coffee experience, with informative  articles, brewing tips, and videos to help you get the most out of your coffee.</p>
                <button>Learn More</button>
              </div>
            </div>
          </div>

          {/* #331711;
         #6C5341;
          #584E3D;
          #ffffff; */}

        </div>
      </div>


    </div>
  )
}

export default About
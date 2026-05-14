import React from 'react'
import "../App.css"
import swiggyLogo from "../images/swiggyLogo.png"
import zomatoLogo from "../images/zomatoLogo.jpg"
import kfc from "../images/kfc.jpg"
const Hero = () => {
  return (
    <div className='hero'>
      <div className="left">
         <span className='title'>TASTE THE BEST KFC CHICKEN</span>
         <p>  
            Full Form of KFC | FullFormsThe full form of KFC is Kentucky Fried Chicken. 
            It is a renowned American fast-food restaurant chain, 
            specializing in fried chicken,
            founded by Colonel Harland Sanders in the 1930s in Corbin, Kentucky. 
            It is now a global brand and a subsidiary of Yum! Brands.            
            Founder: Colonel Harland Sanders.
            Origin: Corbin, Kentucky, in the 1930s, with the first franchise opening in 1952.
            Signature Product: Fried chicken, originally known for a secret recipe of 11 herbs and spices.
            Global Presence: With over 30,000 locations globally, it is the world's second-largest restaurant chain after McDonald's.
            Headquarters: Louisville, Kentucky.
            Renaming: The company officially adopted the abbreviation "KFC" in the 1990s.
         </p>
         <div className='btns'>
          <button className='btn1'>ORDER NOW</button>
          <button className='btn2'>KFC CHICKEN</button>
         </div>
         <div className='social'>
          <span className='social-1'>Also Available on</span>
          <div className='social-icons'>
            <img src={swiggyLogo} alt="" />
            <img src={zomatoLogo} alt="" />
          </div>
         </div>
      </div>

      <div className="right"> 
        <img src={kfc} alt="" />

      </div>
      
      
    </div>
  )
}

export default Hero
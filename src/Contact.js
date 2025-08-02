import Star from './Star';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react'

const Contacts = (props) => {
const [star, setStar] = useState(false)
  
  const handleMouseOver = () =>{
   console.log("You hovered over the image")
  }
  const handleClick = () =>{
    setStar(prevStar => !prevStar)
  }
  
  return (
      
<article className="contact-card">
<img 
src={props.img.src} 
alt={props.img.alt}
onMouseOver={handleMouseOver}
/>
<div className="rating">
 <Star isFilled={star} onClick={handleClick}/>
</div>
<h3>{props.name}</h3> 
<div className="info-group">
<FontAwesomeIcon icon={faPhone} className='call'/>
<p>{props.phoneNumber}</p> 
</div> 
<div className="info-msg">
<FontAwesomeIcon icon={faEnvelope} className='msg'/>
<p>{props.email}</p>
</div> 
</article>

  )
}


export default Contacts
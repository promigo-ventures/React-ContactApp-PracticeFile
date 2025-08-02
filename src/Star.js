import React from 'react'
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Contacts from './Contact';
const Star = (props) => {
  
  const starStyle = {
    color: props.isFilled ? "#FFD43B" : "#bdbdbd",
    cursor: 'pointer',
  }
  return (
    <div>
       <button onClick={props.onClick}>
        <FontAwesomeIcon icon={faStar} style={starStyle}/>
        </button>
    </div> 
  )
}

export default Star
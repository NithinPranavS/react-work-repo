import React from 'react'

function Welcome(props) {
    const college="KIT";
  return (
    <div>
        <h1>Welcome to {props.college}</h1>
        <p>{props.name},Department of {props.dept},{props.year}</p>
     </div>
  )
}

export default Welcome

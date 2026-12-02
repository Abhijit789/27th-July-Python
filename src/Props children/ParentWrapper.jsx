import React from 'react'

function ParentWrapper({children}) {
    // console.log(props.children);
    // let {children}=props;
    console.log(children);
    
    
  return (
    <div>
        {children}
    </div>
  )
}

export default ParentWrapper
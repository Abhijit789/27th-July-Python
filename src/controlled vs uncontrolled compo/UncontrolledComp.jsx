import { useRef } from "react"

function UncontrolledComp() {
    let reference=useRef();
    console.log(reference);

    function provideStyling(){
        reference.current.style.color="red";
        reference.current.style.padding="20px";
        reference.current.style.boxShadow="0px 0px 5px blue,0px 0px 10px violet,0px 0px 15px pink"
    }

    
  return (
    <>
     <input ref={reference} type="text" className="form-control" />
     <button className="btn btn-danger text-light" onClick={provideStyling}>Provide Style</button>
    </>
  )
}

export default UncontrolledComp
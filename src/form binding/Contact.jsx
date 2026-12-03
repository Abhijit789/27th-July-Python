import { useState } from "react"

function ContactForm() {
    // let[name,setName]=useState("")
    // console.log(name);
    let[contactDetails,setContactDetails]=useState({
        name:"",
        email:"",
        photoURL:"",
        city:"",
        contact:""
    })

    let[submittedData,setSubmittedData]=useState({});
    let[isSubmitted,setIsSubmitted]=useState(false)

    function handleChange(e){
        // console.log(e.target.value);
        // console.log(e.target.name);
        let{name,value}=e.target;
        setContactDetails((prevContact)=>({
                ...prevContact,
                [name]:value
        }))
        
    }
    console.log(contactDetails);
    
    function handleSubmit(e){
        e.preventDefault();
        setSubmittedData(contactDetails);
        setIsSubmitted(true)

    }
    console.log("submitted data",submittedData);
    
  return (
    <>
     <div className="container">
        <div className="row mt-2">
            <div className="col">
                <h3>Contact Form</h3>
            </div>
        </div>
        <div className="row mt-4">
            <div className="col-4">
                <form action="" onSubmit={handleSubmit}>
                    <div className="mb-2">
                        <input type="text" placeholder="name" className="form-control"  name="name" onChange={handleChange} id="" />
                    </div>
                    <div className="mb-2">
                        <input type="email" placeholder="email" className="form-control" name="email" onChange={handleChange} id="" />
                    </div>
                    <div className="mb-2">
                        <input type="text" placeholder="photoUrl" className="form-control" name="photoURL" onChange={handleChange} id="" />
                    </div>
                    <div className="mb-2">
                        <input type="tel" placeholder="contact" className="form-control" name="contact" onChange={handleChange} id="" />
                    </div>
                    <div className="mb-2">
                        <input type="text" placeholder="city" className="form-control" name="city" onChange={handleChange} id="" />
                    </div>
                    <div className="mb-2">
                        <input  type="submit" disabled={isSubmitted?true:false} value={"Submit"} className="btn btn-primary" name="" id="" />
                        <input  type="reset" value={"Reset"} className="btn btn-secondary ms-2" name="" id="" />
                    </div>
                </form>
            </div>
        </div>
     </div>
    </>
  )
}

export default ContactForm

function ListRendering1() {
    let colors=["red","orange","pink","hotpink","blue"]
  return (
    <>
        <ul>
            {
                colors?.map((cColor,index)=>{
                    return <li key={index}>{cColor}</li>
                })
            }
        </ul>
    </>
  )
}

export default ListRendering1
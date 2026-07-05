
const Props=(props)=>{
    
    return(

        
        <div className="card">
            <img src={props.img} alt="img"></img>
            <h1>{props.name}</h1>
            <h2>{props.department}</h2>
            <p><span>{props.empId}</span></p>
            <p><span>{props.exp}</span></p>
            <p><span>{props.salary}</span></p>

            <button>View Details</button>
        </div>
    )
}
export default Props;

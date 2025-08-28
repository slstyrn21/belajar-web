const Welcome = (props) => {
    return (
        // <h1 style={{color: props.color ?? "teal"}}>Hello, {props.name}. I'm a {props.job}</h1>
        <div className="card">
            <h1 className="name" style={{color: props.color ?? "teal"}}>Hello, {props.name}</h1>
            <h1 className="job">Job, {props.job}</h1>
        </div>
    ) 
}

export default Welcome
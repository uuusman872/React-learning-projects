import { Component } from "react";

class LifeCycleLogger extends Component {
    constructor (props){ 
        super(props)
        console.log("props: ", props)
    }
    render() {
        return <>
            <div className='logger-container'>
                <h1> Life Cycle Project </h1>
                <p>{this.props.message}</p>
            </div>
        </>
    }
}

export default LifeCycleLogger

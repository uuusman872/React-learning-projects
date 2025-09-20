import { Component } from "react";

class LifeCycleLogger extends Component {
    constructor (props){ 
        super(props)
        console.log("props: ", props)
        this.state = {
            count: 0
        }
        this.incrementCount = this.incrementCount.bind(this)
    }

    componentDidMount() {
        console.log("Component Mounted...")
    }

    incrementCount(){
        this.setState((prevState)=> ({
            count: prevState.count + 1
        }))
    }

    render() {
        return <>
            <div className='logger-container'>
                <h1> Life Cycle Project </h1>
                <p>{this.state.count}</p>
                <button onClick={this.incrementCount} className="secondary-btn"> Update</button>
            </div>
        </>
    }
}

export default LifeCycleLogger

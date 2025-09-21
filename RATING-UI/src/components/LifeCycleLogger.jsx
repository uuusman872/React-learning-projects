import { Component } from "react";

class LifeCycleLogger extends Component {
    constructor (props){ 
        super(props)
        this.state = {
            count: 0
        }
    }

    componentDidMount() {
        console.log("Component Mounted...")
    }

    componentDidUpdate (prevProps, prevState) {
        if(prevState.count !== this.state.count){ 
            console.log("[+] Component Updated...", this.state.count) 
        }
    }

    componentWillUnmount(){
        console.log("[+] Component will not mount")
    }

    incrementCount = () => {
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

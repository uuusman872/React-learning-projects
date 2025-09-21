import { useEffect, useState } from "react"

const LifeCycleLogger = () => {

    const [count, setCount] = useState(0)

    useEffect(()=> {
        console.log("[+] Component is mounted...")
        return ()=> {
            console.log("[+] Component will unMount")
        }
    }, [])

    useEffect(()=>{
        console.log("[+] Component is updated...")
    }, [count])

    const incrementCount = ()=> {
        setCount((prevCount)=> prevCount + 1)
    }

    return <>
        <div className="logger-container">
            <h2>LifeCycle Logger (Functional Component)</h2>
            <p>{count}</p>
            <button className="secondary-btn" onClick={incrementCount}> Update </button>
        </div>
    </>
}


export default LifeCycleLogger

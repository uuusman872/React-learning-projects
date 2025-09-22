import { useRef, useState } from "react"
import TimerDisplay from "./TimerDisplay"
import TimeControl from "./TimeControl"

const Timer = () => {
    const timeRef = useRef(null)
    const [time, setTime] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    const toogleTimer = () => {
        if (isRunning) {
            clearInterval(timeRef.current)
            timeRef.current = null
        } else {
            timeRef.current = setInterval(() => {
                setTime((prevTime) => prevTime + 1)
            }, 1000)
        }
        setIsRunning(!isRunning)
    }

    const resetTimer = () => {
        clearInterval(timeRef.current)
        setIsRunning(false)
        setTime(0)
        timeRef.current = null
    }

    return (
        <div>
            <TimerDisplay timer={time} />
            <TimeControl isRunning={isRunning} onToggle={toogleTimer} onReset={resetTimer} />
        </div>
    );
}

export default Timer
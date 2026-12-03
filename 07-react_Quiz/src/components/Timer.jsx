import React, { useEffect, useState } from 'react'

export default function Timer({ timeout, onTimeout }) {
    
    const [remainingTime, setRemainingTime] = useState(timeout);

    useEffect(() => {
        const timeOut = setTimeout(onTimeout, timeout);
        return ()=>{
            clearTimeout(timeOut)
        }
    }, [timeout, onTimeout]);

    useEffect(() => {
        const interval = setInterval(() => {
            setRemainingTime((prevRemTime) => prevRemTime - 100);
        }, 100);

        return () => {
            clearInterval(interval);
        }
    }, []);


    return (
        <progress value={remainingTime} max={timeout} id='question-time' />
    )
}

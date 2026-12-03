import { useState, useRef } from 'react'
import ResultModal from './ResultModal';


const TimerChallenge = ({ title, targetTime }) => {
    const [timerExpired, setTimerExpired] = useState(false);
    const [timerStarted, setTimerStarted] = useState(false);
    const timerRef = useRef();
    const modalRef = useRef();
    function handleStart() {
        setTimerStarted(true);

        timerRef.current = setTimeout(() => {
            setTimerExpired(true);
            modalRef.current.showModal();;
        }, targetTime * 1000)
    }

    function handleStop() {
        clearTimeout(timerRef.current);
    }
    return (
        <>
            {timerExpired && <ResultModal ref={modalRef}  targetTime={targetTime} result={'Lost'} />}
            <section className='challenge'>
                <h2>{title}</h2>
                <p className='challenge-time'>
                    {targetTime} second{targetTime > 1 ? 's' : ''}
                </p>
                <p>
                    <button onClick={timerStarted ? handleStop : handleStart}>
                        {timerStarted ? 'Stop' : 'Start'} Challenge
                    </button>
                </p>
                <p className={timerStarted ? 'active' : ''}>
                    {timerStarted ? 'Timer is running' : 'Timer inactive'}
                </p>
            </section>
        </>
    )
}

export default TimerChallenge
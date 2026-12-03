import React, { forwardRef, useRef } from 'react'
import { createPortal } from 'react-dom';

// const ResultModal = ({ result, targetTime }) => {
//     const overlayRef = useRef();
//     function handleOverlay() {
//        overlayRef.current.classList.add('overlay-hidden');
//     }
//     return (
//         <>

//             <dialog className='result-modal' open>
//                 <h2>You {result}</h2>
//                 <p>The target time was <strong>{targetTime} seconds.</strong></p>
//                 <p>You stopped the timer with <strong>X seconds left.</strong></p>
//                 <form onClick={handleOverlay} method='dialog'>
//                     <button>Colse</button>
//                 </form>
//             </dialog>
//             <div ref={overlayRef}  className='overlay'></div>
//         </>
//     )
// }

const ResultModal = forwardRef(({ result, targetTime }, ref) => {
    const overlayRef = useRef();
    function handleOverlay() {
        overlayRef.current.classList.add('overlay-hidden');
    }
    return createPortal(
        <>
            <dialog ref={ref} className='result-modal' open>
                <h2>You {result}</h2>
                <p>The target time was <strong>{targetTime} seconds.</strong></p>
                <p>You stopped the timer with <strong>X seconds left.</strong></p>
                <form onClick={handleOverlay} method='dialog'>
                    <button>Colse</button>
                </form>
            </dialog>
        </>
        , document.getElementById('modal')
    )
})

export default ResultModal
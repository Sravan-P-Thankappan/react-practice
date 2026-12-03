
import { forwardRef, useImperativeHandle, useRef } from 'react'
import { createPortal } from 'react-dom'


const Modal = forwardRef(({ children }, ref) => {
    const dialogRef = useRef();
    useImperativeHandle(ref,()=>{
        return {
            open(){
                dialogRef.current.showModal();
            }
        }
    });
    return createPortal(
        <dialog ref={dialogRef} className='backdrop:bg-stone-900/90 p-4 rounded-md shadow-md'>
            {children}
            <form className='text-right' method='dialog' action="">
                <button className="px-4 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-400 hover:bg-stone-600 hover:text-stone-100">Close</button>
            </form>
        </dialog>,
        document.getElementById('modal-root')
    );
})

export default Modal
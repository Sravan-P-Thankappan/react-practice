import { useState } from "react";
import Header from "./components/Header";
import Quiz from "./components/Quiz";

function App() {
    
    return (
        <>
            <Header />
            <main onClick={()=>setC(c+1)}>
                <Quiz />
            </main>
        </>
    )
}

export default App;

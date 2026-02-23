import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns]= useState(0);

    const [sixes, setSixex]=useState(0);
    const handleSingle=()=>{
        const updatedRuns=runs+1;
        setRuns(updatedRuns);
    }
    const handleDoubles=()=>{
        const updatedRuns=runs+2;
        setRuns(updatedRuns);
    }
    const handleThrees=()=>{
        const updatedRuns=runs+3;
        setRuns(updatedRuns);
    }
    const handleFours=()=>{
        const updatedRuns=runs+4;
        setRuns(updatedRuns);
    }
    const handleSix=()=>{
        const updatedRuns=runs+6;
        const updatedSixes=sixes+1;
        setSixex(updatedSixes);
        setRuns(updatedRuns);
    }
    return(
        <div>
            <h3>Player: Bangladesh</h3>
            <p><small>Six: {sixes}</small></p>
            {
                runs> 50 && <p>You score: 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleDoubles}>Doubles</button>
            <button onClick={handleThrees}>Threes</button>
            <button onClick={handleFours}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )

}
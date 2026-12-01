import {useEffect} from "react";
import confetti from "canvas-confetti";
import pedroMP4 from "../assets/pedro.mp4"
import pedroOGG from "../assets/pedro.ogg"

function GoodAnswer(){
    useEffect(() => {
        const common = { particleCount: 1000, startVelocity: 70, spread: 90, gravity: 1.2, ticks: 200 };
        confetti({ ...common, angle: -45, origin: { x: 0, y: -0.1 } });
        confetti({ ...common, angle: 225, origin: { x: 1, y: -0.1 } });
    }, []);
    return(
        <>
            <p>YAY</p>
            <video className={"goodVideo"} autoPlay loop muted>
                <source src={pedroMP4} type="video/mp4"/>
                <source src={pedroOGG} type="video/ogg"/>
            </video>


        </>
    )
}

export default GoodAnswer;
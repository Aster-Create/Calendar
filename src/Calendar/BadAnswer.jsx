import probData from "./problems.json";
import sadPedro from "../assets/sadRacoon.png"

function BadAnswer({box}){
    const TodayProblem = probData.problems.find((p) => p.id === box);
    if (!TodayProblem) {
        return <p>Aucun défi trouvé pour la case {box}</p>;
    }
    return(
        <>
            <p>Nope</p>
            <img className={"badImg"} src={sadPedro} alt={'No broooooo'}></img>
            <p className={"ansText"}>Réponse : {TodayProblem.answer}</p>
            <p className={"ansText"}>Explication : {TodayProblem.explanation}</p>
        </>
    )
}

export default BadAnswer;
import { useState } from 'react';
import probData from './problems.json';

function Problem({ box, onValidate }) {
    const [input, setInput] = useState('');

    const TodayProblem = probData.problems.find((p) => p.id === box);
    if (!TodayProblem) {
        return <p>Aucun défi trouvé pour la case {box}</p>;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('envoyé par Problem:', input, TodayProblem.answer, typeof TodayProblem.answer);
        onValidate(input, TodayProblem.answer);
    };

    return (
        <section className="ProblemQuestion">
            <p className={"questionText"}>{TodayProblem.question}</p>
            <form onSubmit={handleSubmit}>
                <input
                    className="ProblemInput"
                    type="text"
                    inputMode="decimal"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    autoFocus
                />
                <p className={"questionText"}>Attention, entrer uniquement des nombres, et les virgules s'écrivent avec '.'</p>
                <button className="buttonAnswer" type="submit">Valider</button>
            </form>
        </section>
    );
}

export default Problem;

import { useEffect, useState } from 'react';
import './Calendar.css';
import confetti from 'canvas-confetti';
import PageTitle from '../PageTitle.jsx';
import Problem from './Problem.jsx';
import GoodAnswer from './GoodAnswer.jsx';
import BadAnswer from './BadAnswer.jsx';

function Calendar() {
    const [page, setPage] = useState('question');
    const box = new Date().getDate();

    useEffect(() => {
        const common = { particleCount: 1000, startVelocity: 70, spread: 90, gravity: 1.2, ticks: 200 };
        confetti({ ...common, angle: -45, origin: { x: 0, y: -0.1 } });
        confetti({ ...common, angle: 225, origin: { x: 1, y: -0.1 } });
    }, []);

    function validateAnswer(input, answer) {
        const cleaned = String(input).trim().replace(',', '.');
        const user = cleaned === '' ? NaN : Number(cleaned);
        const expected = Number(answer);

        console.log({ input, cleaned, user, expected }); // pour débugger

        const ok = !Number.isNaN(user) && Math.abs(user - expected) < 1e-9;
        setPage(ok ? 'goodAnswer' : 'badAnswer');
    }

    return (
        <>
            <PageTitle />
            <h3>Défi numéro {box}</h3>
            {page === 'question' && <Problem box={box} onValidate={validateAnswer} />}
            {page === 'goodAnswer' && <GoodAnswer />}
            {page === 'badAnswer' && <BadAnswer box={box} />}
        </>
    );
}

export default Calendar;
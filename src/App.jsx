import { useState } from 'react';
import WelcomePage from './WelcomePage/WelcomePage.jsx';
import Calendar from './Calendar/Calendar.jsx';

function App() {
    const [page, setPage] = useState('home');

    return (
        <>
            {page === 'home' ? (
                <WelcomePage onOpen={() => setPage('calendar')} />
            ) : (
                <Calendar />
            )}
        </>
    );
}

export default App;
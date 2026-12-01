import { useState } from 'react'
import './WelcomePage.css'
import PageTitle from '/src/PageTitle'
function WelcomePage({onOpen}) {
    return (
        <>
            <PageTitle/>
            <div className={'buttonPart'}>
                <h4>Découvre ta case du jour</h4>
                <button className={'startButton'} type={'button'} onClick={onOpen}>
                    CLIQUE ICI (MOUEHEHE)
                </button>
            </div>
        </>
    )
}

export default WelcomePage
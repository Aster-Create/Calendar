import { useState } from 'react'
import './PageTitle.css'
import flower from './assets/winterFl.svg'

function PageTitle() {
    const [count, setCount] = useState(0);
    const current = new Date();
    const date = `${current.getDate()}/${current.getMonth()+1}/${current.getFullYear()}`;
    return (
        <div className={'PageTitle'}>
            <img className={'leftTitleImg'}  src={flower} alt={'Christmas Flower'}></img>
            <div className={'PageTitleText'}>
                <h2>{date}</h2>
                <h2> Bienvenue dans ton calendrier de l'Avent préféré !</h2>
            </div>
            <img className={'rightTitleImg'}  src={flower} alt={'Christmas Flower'}></img>
        </div>
    )
}

export default PageTitle
import { useEffect, useState } from 'react'
import './App.css'
import { db} from "../firebase";
import { doc, updateDoc, collection, addDoc, query, getDocs } from "firebase/firestore";
import { orderBy, serverTimestamp } from 'firebase/firestore';



function App() {
    
    function PreviewComponent(){
        return (
        <main className="App">
            <header>
                <div className="header-container">
                    <p className="title">MOODBOARD-IFY</p>
                    <div className="tabs">
                        <button className="login">login</button>
                        <button>saved moodboards</button>
                    </div>
                </div>
                <p className="tagline">Input a color and receive a moodboard!</p>
            </header>
            <div className="body">
                <div className="color-input-container">
                    <label>Color (HEX code): <br/>#<input/></label>
                    <button>Enter</button>
                </div>
                <div className="moodboard-container">

                </div>
            </div>
        </main>
        )
    }

    return (
    <PreviewComponent />

)}

export default App;


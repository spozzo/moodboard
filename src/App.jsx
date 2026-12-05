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
                <button className="login">login</button>
                </div>
                <p className="tagline">Input a color and receive a moodboard!</p>
            </header>
            <div className="body">
                <div className="color-input">
                <label>
                Color (HEX or name): <input/>
                </label>
                <button>Enter</button>
                </div>
            </div>
        </main>
        )
    }

    return (
    <PreviewComponent />

)}

export default App;


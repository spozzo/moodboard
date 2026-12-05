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
                    <h1 className="title">MOODBOARD-IFY</h1>
                    <div className="tabs">
                        <button className="login">login</button>
                        <button>saved moodboards</button>
                    </div>
                </div>
                <h2 className="tagline">Input a color and receive a moodboard!</h2>
            </header>
            <div className="body">
                <div>
                <div className="color-input-container">
                    <label>Color (HEX code): <br/>#<input/></label>
                    <button>Enter</button>
                </div>
                <div className="login-container">
                    <button className="login">login to save moodboard</button>
                    
                    
                </div>
                <p>Thank you for using moodboardify!</p>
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


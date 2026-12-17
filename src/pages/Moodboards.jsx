// This page loads saved moodboards if a user is logged in

import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, query, getDocs, where } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import '../Moodboard.css'

function Moodboard() {
  const [user, setUser] = useState(null);
  const [moodboards, setMoodboards] = useState([]);

  // Checks if a user is signed in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
    });
    return unsubscribe;
  }, []);

  // Retrieves moodboard data from database if a user is signed in
  useEffect(() => {
        async function getItemsFromDb() {
            try {
                const q = query(collection(db, "moodboards"), where("userId", "==", user.uid));
                const querySnapshot = await getDocs(q);
                const fetchedMoodboards = querySnapshot.docs.map((note) => ({ ...note.data(), id: note.id }));
                setMoodboards(fetchedMoodboards);
            } catch (e) {
                console.error("Error fetching items: ", e);
            }
        }
        if (user) {
            getItemsFromDb();
        }
    }, [user]);
  
  // Displays a single moodboard
  function MoodboardPreviewComponent(colorName, colorQuery, colorText, palette1, palette2, palette3, images){
        return(
        <main>
        <h2>{colorName} </h2>

        <div className="palette"> 
        <div className="palette-color" style={{backgroundColor: colorQuery, color: colorText}}></div>
        <div className="palette-color"></div>
        <div className="palette-color" style={{backgroundColor: palette1[0], color: 'white'}}>{palette1[0]}</div>
        <div className="palette-color" style={{backgroundColor: palette1[1], color: 'white'}}>{palette1[1]}</div>
        <div className="palette-color" style={{backgroundColor: palette1[2], color: 'white'}}>{palette1[2]}</div>
        <div className="palette-color" style={{backgroundColor: palette1[3], color: 'white'}}>{palette1[3]}</div>
        <div className="palette-color" style={{backgroundColor: palette1[4], color: 'white'}}>{palette1[4]}</div>
        </div>

        <div className="palette"> 
        <div className="palette-color" style={{backgroundColor: colorQuery, color: colorText}}>{colorQuery}</div>
        <div className="palette-color"></div>
        <div className="palette-color" style={{backgroundColor: palette2[0], color: 'white'}}>{palette2[0]}</div>
        <div className="palette-color" style={{backgroundColor: palette2[1], color: 'white'}}>{palette2[1]}</div>
        <div className="palette-color" style={{backgroundColor: palette2[2], color: 'white'}}>{palette2[2]}</div>
        <div className="palette-color" style={{backgroundColor: palette2[3], color: 'white'}}>{palette2[3]}</div>
        <div className="palette-color" style={{backgroundColor: palette2[4], color: 'white'}}>{palette2[4]}</div>
        </div>

        <div className="palette"> 
        <div className="palette-color" style={{backgroundColor: colorQuery, color: colorText}}></div>
        <div className="palette-color"></div>
        <div className="palette-color" style={{backgroundColor: palette3[0], color: 'white'}}>{palette3[0]}</div>
        <div className="palette-color" style={{backgroundColor: palette3[1], color: 'white'}}>{palette3[1]}</div>
        <div className="palette-color" style={{backgroundColor: palette3[2], color: 'white'}}>{palette3[2]}</div>
        <div className="palette-color" style={{backgroundColor: palette3[3], color: 'white'}}>{palette3[3]}</div>
        <div className="palette-color" style={{backgroundColor: palette3[4], color: 'white'}}>{palette3[4]}</div>
        </div>

        <br></br>
        <div className = "grid-container">
            <div><img className = "grid-image" src={images[0]} ></img></div>
            <div><img className = "grid-image" src={images[1]} ></img></div>
            <div><img className = "grid-image" src={images[2]} ></img></div>
            <div><img className = "grid-image" src={images[3]} ></img></div>
            <div><img className = "grid-image" src={images[4]} ></img></div>
        </div>
        <div className = "grid-container">
            <div><img className = "grid-image" src={images[5]} ></img></div>
            <div><img className = "grid-image" src={images[6]} ></img></div>
            <div><img className = "grid-image" src={images[7]} ></img></div>
            <div><img className = "grid-image" src={images[8]} ></img></div>
            <div><img className = "grid-image" src={images[9]} ></img></div>
        </div>
        </main>
        )
 
    }
// Prompts a user to log in to view saved moodboards if they are not signed in
if (user === null) {
  return (
    <main>
      <p>Please login to view saved moodboards</p>
    </main>
  );
}

// Displays moodboards by mapping saved moodboard data to previously created moodboard preview
return(
  <main>
    <div className = "moodboards" >{moodboards.map(item => (<li key={item.id} className="moodboard">{MoodboardPreviewComponent(item.name, item.hex, item.contrast, item.palette1, item.palette2, item.palette3, item.images)}</li>))} </div>
    </main>
)
}

export default Moodboard;

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import '../Home.css'



function Home() {
    const [query, setQuery] = useState("");
    const colorAPI = "https://www.thecolorapi.com/id?hex=";
    const paletteAPI = "https://www.thecolorapi.com/scheme?hex=";
    const pictureAPI = "https://pixabay.com/api/?key=58424942-f9caf25b695b2abd4a48a59d6&q="
    const [colorName, setColorName] = useState("");
    const [colorIMG, setColorIMG] = useState("");
    const [images, setImages] = useState([])
    const [palette, setPalette] = useState([])
    const[colorText, setColorText] = useState("");
    const[colorQuery, setColorQuery] = useState(null)

    const [user, setUser] = useState(null);
    
      useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
          if (user) {
            // User is logged in
            setUser(user);
          } else {
            // No user is logged in
            setUser(null);
            // TODO 2c: send logged-out visitors to the /login page
          }
        });
        return unsubscribe;
      }, []);


    async function colorRequest(e){
        e.preventDefault();
        const colorResponse = await fetch(colorAPI + query);
        const colorData = await colorResponse.json();
        setColorName(colorData["name"]["value"])
        setColorIMG(colorData["image"])
        setColorText(colorData["contrast"]["value"])

        const paletteResponse = await fetch(paletteAPI + query + "&mode=analogic-complement&count=5");
        const paletteData = await paletteResponse.json();
        const paletteArray = [paletteData["colors"][0]["hex"]["value"], paletteData["colors"][1]["hex"]["value"], paletteData["colors"][2]["hex"]["value"], paletteData["colors"][3]["hex"]["value"], paletteData["colors"][4]["hex"]["value"]]
        setPalette(paletteArray)


        const qColorName = colorData["name"]["value"].replace(/\s/g, '+');
        const imageResponse = await fetch(pictureAPI + qColorName);
        const imageData = await imageResponse.json();
        const imageDataFiltered = imageData["hits"].slice(0, 10)
        const imageURLs = [imageDataFiltered[0]["webformatURL"], imageDataFiltered[1]["webformatURL"], imageDataFiltered[2]["webformatURL"], imageDataFiltered[3]["webformatURL"], imageDataFiltered[4]["webformatURL"], imageDataFiltered[5]["webformatURL"], imageDataFiltered[6]["webformatURL"], imageDataFiltered[7]["webformatURL"], imageDataFiltered[8]["webformatURL"], imageDataFiltered[9]["webformatURL"]]
        setImages(imageURLs)
        setColorQuery('#' +query)
        }
    
    function saveMoodboard(){
        

        }

    function MoodboardPreviewComponent(){
        return(
        <div>
         <h2>{colorName}</h2>
        <div className="palette"> 
        <div className="palette-color" style={{backgroundColor: colorQuery, color: colorText}}>{colorQuery}</div>
        <div className="palette-color"></div>
        <div className="palette-color" style={{backgroundColor: palette[0], color: 'white'}}>{palette[0]}</div>
        <div className="palette-color" style={{backgroundColor: palette[1], color: 'white'}}>{palette[1]}</div>
        <div className="palette-color" style={{backgroundColor: palette[2], color: 'white'}}>{palette[2]}</div>
        <div className="palette-color" style={{backgroundColor: palette[3], color: 'white'}}>{palette[3]}</div>
        <div className="palette-color" style={{backgroundColor: palette[4], color: 'white'}}>{palette[4]}</div>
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
        </div>
        )
 
    }
        if (user === null) {
        return(
             <main className="App">
            <div className="body">
                <div>
                <div className="color-input-container">
                    <form onSubmit={colorRequest}>
                    <label>Color (HEX code): </label><br/>#<input value={query} id="query" name="query" onChange={(e) => setQuery(e.target.value)}/>
                    <button type="submit" >Enter</button>
                    </form>
                </div>
                <div className="login-container">
                    <button className="login"> <Link to="/login">login to save moodboard</Link></button>  
                </div>
                <p>Thank you for using moodboardify!</p>
                </div>
                <div className="moodboard-container">
                    <MoodboardPreviewComponent />
                </div>
                
            </div>
            
        </main>
        )
    }
        return(
             <main className="App">
            <div className="body">
                <div>
                <div className="color-input-container">
                    <form onSubmit={colorRequest}>
                    <label>Color (HEX code): </label><br/>#<input value={query} id="query" name="query" onChange={(e) => setQuery(e.target.value)}/>
                    <button type="submit" >Enter</button>
                    </form>
                </div>
                <div className="login-container">
                    <button className="login" onClick={saveMoodboard}> save moodboard </button>  
                </div>
                <p>Thank you for using moodboardify!</p>
                </div>
                <div className="moodboard-container">
                    <MoodboardPreviewComponent />
                </div>
                
            </div>
            
        </main>
        )
    }


export default Home;

import { useEffect, useState } from 'react'
import './App.css'
import { db} from "../firebase";
import { doc, updateDoc, collection, addDoc, query, getDocs } from "firebase/firestore";
import { orderBy, serverTimestamp } from 'firebase/firestore';



function App() {
    const [notesList, setList] = useState([]); 
    
    useEffect(() => {
        async function getItemsFromDb() {
            try {
                const q = query(collection(db, "notes"), orderBy("createdAt"));
                const querySnapshot = await getDocs(q);
                const fetchedNotes = querySnapshot.docs.map((note) => ({ ...note.data(), id: note.id }));
                setList(fetchedNotes);
            } catch (e) {
                console.error("Error fetching items: ", e);
            }
        }
        getItemsFromDb();
        
    }, []);

    async function addNote(){
            try {
                const noteRef = await addDoc(collection(db, "notes"), {
                    title: "My note " + (notesList.length + 1),
                    content: "Note content " + (notesList.length + 1),
                    createdAt: serverTimestamp()
                });
                const newList = notesList.concat([{ id: noteRef.id, title: "My note " + (notesList.length + 1), content: "Note content " + (notesList.length + 1)}]);
                setList(newList);

            } catch (e) {
                console.error("Error adding note: ", e);
            }
        }
    

  
    
    async function noteChange(title, content, noteID) {
        const noteRef = doc(db, "notes", noteID);
        await updateDoc(noteRef, {id: noteID, title: title, content: content})
        
        const newList = notesList.map(item => {
            if (i === noteID) {
            return (<li key={item.id} className="note">{NotePreviewComponent(title, content, noteID)}</li>);
            } 
            else {
            return (<li key={item.id} className="note">{NotePreviewComponent(item.title, item.content, noteID)}</li>)
            }
        })
    setList(newList);
    }

    function NotePreviewComponent(title, content, noteID, updateNote) {
        const [editingTitle, setEditingTitle] = useState(false);
        const [editingParagraph, setEditingParagraph] = useState(false);
        const [noteTitle, setNoteTitle] = useState(title);
        const [noteParagraph, setNoteParagraph] = useState(content)
       
        if (editingTitle) {
            return (
            <div className = "content">
            <input autoFocus className = "noteTitleInput" value = {noteTitle} onChange={e => setNoteTitle(e.target.value)} onBlur = {(e) => {setEditingTitle(false) ; noteChange(e.target.value, noteParagraph, noteID)}} />
            <div className = "noteParagraph" onDoubleClick = {(e) => setEditingParagraph(true)}> {noteParagraph}</div>
            </div>
            )
        } 
        if (editingParagraph) {
            return (
            <div className = "content">
            <div className = "noteTitle" onDoubleClick = {() => setEditingTitle(true)}> {noteTitle} </div>
            <textarea autoFocus value = {noteParagraph} className = "noteParagraphInput" onChange={e => setNoteParagraph(e.target.value)} onBlur = {(e) => {setEditingParagraph(false) ; noteChange(noteTitle, e.target.value, noteID)}}/>
            </div>
            )
        }
        return (
            <div className = "content">
            <div className = "noteTitle" onDoubleClick = {() => setEditingTitle(true)}> {noteTitle} </div>
            <div className = "noteParagraph" onDoubleClick = {() => setEditingParagraph(true)}> {noteParagraph}</div>
            </div>
            )


    }
    
    function PreviewComponent(){
        return (
        <main className="App">
            <header>

                <p className="title"> Notes</p>
                <div></div>
                <button type="button" className="button" onClick={() => addNote()}>➕ Add note </button>

            </header>
            <div className="notesContainer" >
            <div className = "notes" >{notesList.map(item => (<li key={item.id} className="note">{NotePreviewComponent(item.title, item.content, item.id, noteChange)}</li>))} </div>
            </div>
        </main>
        )
    }

    return (
    <PreviewComponent />

)}

export default App;


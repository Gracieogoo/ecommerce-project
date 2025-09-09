import { useState, useEffect } from 'react';
import './index.css';

import { NoteEditor } from './components/note-editor';
import { useDate } from './2-components-and-hooks';

function App() {
    const [notes, setNotes] = useState([])
    const [activeNote, setActiveNote] = useState({})
    const date = useDate()


    useEffect(() => {
        const storedNotes = window.localStorage.getItem('react-notes') ?? '[]';

        setNotes(JSON.parse(storedNotes))
    }, [])

    const createNote = () => {
        // Create a new note object with a random id
        const newNote = {
            id: Math.random() * 50000000, // Unique id
            title: "Untitled",
            content: null,
            date
        }

        // Push the new note into the existing note list
        setNotes([...notes, newNote])

        // Save updated note list to localStorage
        window.localStorage.setItem('react-notes', JSON.stringify(notes))

    }

    // Function to delete a note by its ID
    const deleteNote = (noteId) => {
        // Filter out the note to be deleted
        const updatedNotes = notes.filter(note => note.id !== noteId)

        // Update state and localStorage
        setNotes(updatedNotes)
        window.localStorage.setItem('react-notes', JSON.stringify(updatedNotes))
    }


    return (
        <div className="app">
            <div className="note-list">
                <h2>Notes</h2>
                <button className="create-btn" onClick={createNote}>Create Note</button>
                <ul>
                    {notes.map((note) => (
                        <li key={note.id} onClick={() => setActiveNote(note)}>
                            <div className='note-data'>
                            <p>{note.title}</p>
                            <span>{note.date}</span>
                            </div>
                            <button className="delete-btn" onClick={() => deleteNote(note.id)}>Delete</button>
                        </li>
                    ))}
                </ul>
            </div>
            <NoteEditor
                note={activeNote}
                setNote={setActiveNote}
                notes={notes}
                setNotes={setNotes}
            />
        </div>
    );
}

export default App;

import { useEffect, useState } from 'react'
import { useDate } from '../2-components-and-hooks'

const NoteEditor = ({ note, notes, setNotes }) => {
    const date = useDate()
    const [noteData, setNoteData] = useState(null)

    useEffect(() => setNoteData(note), [note])

    const saveNote = () => {
        const updatedNotes = notes.map((note) => {
            if (note.id === noteData.id) {
                return {...noteData, date}
            }
            else {
                return note
            }
        })

        setNotes(updatedNotes)
        window.localStorage.setItem('react-notes', JSON.stringify(updatedNotes))
    }

    return (
        <div className="note-editor">
            <input
                type="text"
                placeholder="Note Title"
                value={noteData?.title ?? ""}
                onChange={(e) => setNoteData({ ...noteData, title: e.target.value })}
            />
            <textarea
                placeholder="Note Content"
                onChange={(e) => setNoteData({ ...noteData, content: e.target.value })}
                value={noteData?.content ?? ""}
            />
            <button className="save-btn" onClick={saveNote}>Save</button>
        </div>
    )
}


export default NoteEditor
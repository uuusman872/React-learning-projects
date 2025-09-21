import { useEffect, useState } from "react"
import NotesList from "./Noteslist"
import TextInput from "./inputs/TextInput"
import SelectInput from "./inputs/SelectInput"
import TextAreaInput from "./inputs/TextAreaInput"

const NoteForm = ({ notes, setNotes }) => {
    const [formData, setFormData] = useState({
        title: '',
        category: '',
        priority: '',
        description: ''
    })

    const [isFormVisible, setIsFormVisible] = useState(true)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.title | !formData.description) return;

        const newNote = { id: Date.now(), ...formData }
        setNotes([newNote, ...notes])

        setFormData({
            title: '',
            category: '',
            priority: '',
            description: ''
        })
        console.log(notes)
    }

    const deleteNote = (id)=> {
        setNotes(notes.filter((note)=> note.id !== id))
    }

    useEffect(()=> {
        console.log("[+] Loading note's from local storage")
        const notes = JSON.parse(localStorage.getItem('notes'))
        setNotes(notes)
    }, [])

    useEffect(()=>{
        console.log("[+] Setting the notes in the local storage")
        localStorage.setItem('notes', JSON.stringify(notes))
    }, [notes])

    return <>
        <button onClick={() => setIsFormVisible(!isFormVisible)} className="
            w-full bg-gray-100 border border-gray-300 
            text-purple-800 py-2 rounded-lg cursor-pointer 
            hover: bg-purple-200 hover: border-purple-300 transition mb-4">
            {isFormVisible ? 'Hide Form ✖️' : 'Add New Note ➕'}
        </button>

        {isFormVisible && (
            <form action="" className="mb-6" onSubmit={handleSubmit}>
                <TextInput value={formData.title} label={'Title'} name={'title'} onChange={handleChange} />
                <SelectInput
                    label="Category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    options={[
                        { value: "Work", label: "📂 Work" },
                        { value: "Personal", label: "🏠 Personal" },
                        { value: "Ideas", label: "💡 Ideas" },
                    ]}
                />
                <SelectInput
                    label="Priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    options={[
                        { value: "High", label: "🔴 High" },
                        { value: "Medium", label: "🟠 Medium" },
                        { value: "Low", label: "🟢 Low" },
                    ]}
                />
                <TextAreaInput label='Description'
                    name='description'
                    value={formData.description}
                    onChange={handleChange}
                    required />
                <button className="w-full bg-purple-500 text-white py-2 rounded-lg cursor-pointer hover:bg-purple-600">
                    Add Notes
                </button>
            </form>
        )}
        <NotesList notes={notes} deleteNote={deleteNote}/>
    </>
}

export default NoteForm
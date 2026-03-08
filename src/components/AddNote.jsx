import { useContext, useState, useRef, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";

const AddNote = () => {
  const { addNote } = useContext(NotesContext);
  const [note, setNote] = useState("");

  const inputRef = useRef(null);

  
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (note.trim() === "") return;

    addNote(note);
    setNote("");
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={handleAdd}>Add Note</button>
    </div>
  );
};

export default AddNote;
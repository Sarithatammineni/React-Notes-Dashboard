import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";

const NotesList = () => {
  const { notes } = useContext(NotesContext);
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div>
      <h3>Notes List</h3>

      {notes.map((note, index) => (
        <div
          key={index}
          onClick={() => setSelectedIndex(index)}
          style={{
            padding: "10px",
            margin: "5px",
            border: "1px solid black",
            backgroundColor: selectedIndex === index ? "yellow" : "white",
            cursor: "pointer"
          }}
        >
          {note}
        </div>
      ))}
    </div>
  );
};

export default NotesList;
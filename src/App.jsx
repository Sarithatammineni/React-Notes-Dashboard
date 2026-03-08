import AddNote from "./components/AddNote";
import NotesList from "./components/NotesList";
import { NotesProvider, NotesContext } from "./context/NotesContext";
import { useContext } from "react";

const NotesDashboard = () => {
  const { notesCount } = useContext(NotesContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes Dashboard</h1>

      <AddNote />

      <p>Total Notes: {notesCount}</p>

      <NotesList />
    </div>
  );
};

function App() {
  return (
    <NotesProvider>
      <NotesDashboard />
    </NotesProvider>
  );
}

export default App;
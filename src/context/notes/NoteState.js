import noteContext from "./noteContext";
import { useState } from "react";

const NoteState=(props)=>{
    const host="https://localhost:5000"
    const notesInitial=[{

    }]

    const addNote=(title,description,tag)=>{
        const note=null;
        setNotes(notes.concat(note))
    }

    const deleteNote=(id)=>{
        const newNotes=notes.filter((note)=>{return note._id!=id})
        setNotes(newNotes);

    }

    const editNote=async (id,title,description,tag)=>{
        
            const response = await fetch(`${host}/api/notes/addnote`, {
                method: "POST", 
                headers: {
                  "Content-Type": "application/json",
                  "auth-token":""
                },
                body: JSON.stringify(data), 
              });
              const json=response.json();
              return json; 
            }

        for(let i=0;i<notes.length;i++){
            const element=notes[i];
            if(element._id===id){
                element.title=title;
                element.description=description;
                element.tag=tag;
            }
        }
    }

    const [notes,setNotes]=useState(notesInitial)
    return(
        <noteContext.Provider value={{notes,setNotes}}>
            {props.children}
        </noteContext.Provider>
    )
}

export default NoteState
import React ,{useContext,useState} from 'react'
import { noteContext } from "../context/notes/noteContext";

function AddNote() {
    const context=useContext(noteContext);
    const {addNote}=context;

    const [note,setNote]=useState({title:"",description:"",tag:""});
  const handleClick=(e)=>{
    e.preventDefault();
    addNote(note.title,note.description,note.tag);
  }

  const onChange=(e)=>{
    setNote({...note,[e.target.name]:e.target.value});
  }

  return (
      <div className="container my-3">
        <h1>Add your note</h1>
        <form>
          <div className="form-group">
            <label htmlFor="exampleInputEmail1">title</label>
            <input
              type="text"
              className="form-control"
              id="title"
              name="title"
              aria-describedby="emailHelp"
              onChange={onChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="description" className='form-label'>Description</label>
            <input
              type="text"
              className="form-control"
              id="description"
              name="description"
              placeholder="Description"
              onChange={onChange}
            />
          </div>
          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="exampleCheck1"
            />
            <label className="form-check-label" htmlFor="exampleCheck1">
              Check me out
            </label>
          </div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
  )
}

export default addNote

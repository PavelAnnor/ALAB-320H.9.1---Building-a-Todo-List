import { useContext, useRef, useState } from "react";
import { ToDoItemContext } from "../contexts/context";

function TodoItem({ item, index }) {

  const { itemsArray, setItemsArray } = useContext(ToDoItemContext);

  
  const [deletedDisabled, setDeleteDisabled]= useState(true)

  const [editState, setEditState] = useState(false)

  //stored in a stateVarble bc a chnage in the text should trigger a rerender
  const [itemText,setItemText] = useState(item)

  //used for Dom reference to input text when editing 
  const editTextInput = useRef()
  

//filter out the selected item
  function handleDelete(e){
    e.preventDefault()
    setItemsArray(()=>itemsArray.filter(i=> i!=item))
  }


  function handleEdit(e){
    e.preventDefault();
    setEditState(true)
  }


  function handleSave(e) {
    e.preventDefault();
    setItemText((itemText)=>editTextInput.current.value? editTextInput.current.value:itemText) //if no edit is made, set it back to what it waas
    setEditState(false);
   


  }

  const fixedItem = (
    <form style={{ display: "flex" }}>
      <input
        type="checkbox"
        onChange={() => {
          setDeleteDisabled((deletedDisabled) => !deletedDisabled);
        }}
      ></input>
      <p>{itemText}</p>
      <button onClick={handleEdit}>Edit</button>
      <button onClick={handleDelete} disabled={deletedDisabled ? true : false}>
        Delete
      </button>
    </form>
  );

    const editingItem = (
      <form style={{ display: "flex" }}>
        <input type="text" placeholder={itemText}ref={editTextInput} ></input>
        <button onClick={handleSave}>Save</button>
      </form>
    );
    

    return (
        editState? editingItem : fixedItem
    );
}

export default function ToDoItemContainer() {


  const { itemsArray } = useContext(ToDoItemContext);
  

  const i = itemsArray.map((i) => {
   return <TodoItem item={i} key={i}></TodoItem>;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {i}
    </div>
  );
}

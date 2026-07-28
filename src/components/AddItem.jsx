import { useRef,useContext } from "react";
import { ToDoItemContext } from "../contexts/context";



  

export default function AddItem() {
  const addItemInput = useRef(null);

  const { itemsArray, setItemsArray } = useContext(ToDoItemContext);
  


  function handleClick(e) {
    e.preventDefault();
    setItemsArray([...itemsArray, addItemInput.current.value]);
    addItemInput.current.value = ""
  }
  



  return (
    <div>
      <input type="text" placeholder="Add Item" ref={addItemInput}></input>
      <button onClick={handleClick}>Add Item</button>
    </div>
  );
}


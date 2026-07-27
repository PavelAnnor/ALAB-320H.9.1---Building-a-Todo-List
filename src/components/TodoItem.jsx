import { useContext, useRef, useState } from "react";
import { ToDoItemContext } from "../contexts/context";

function TodoItem({ item, index }) {

  const { itemsArray, setItemsArray } = useContext(ToDoItemContext);


  function handleDelete(e){

    e.preventDefault()
    setItemsArray(()=>itemsArray.filter(i=> i!=item))

  }
    

    return(



    <form style = {{display:"flex"}}>
         <input type = "checkbox"></input>
            <p>{item}</p>
            <button>Edit</button>
            <button onClick={handleDelete}>Delete</button>
    </form>
    )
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

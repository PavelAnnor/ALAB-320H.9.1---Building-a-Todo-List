
import TodoItemContainer from "./components/TodoItem"
import AddItem from "./components/AddItem";

import {useState, useRef} from "react"
import {ToDoItemContext} from "./contexts/context.js";






export default function App(){


  


  const [itemsArray,setItemsArray]= useState([])





  return (
    <ToDoItemContext.Provider value={{ itemsArray, setItemsArray }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h1>Create a To-Do List</h1>
        <AddItem
          itemsArray={itemsArray}
          setItemsArray={setItemsArray}
        ></AddItem>
        <TodoItemContainer itemsArray={itemsArray}></TodoItemContainer>
      </div>
    </ToDoItemContext.Provider>
  );

}
import styles from "./App.module.css";
import { Routes, Route } from "react-router-dom";
import { TaskPage } from "./page";
import { MainPage } from "./page";
import { NotFoundPage } from "./page";
import { useState } from "react";

function App() {
	
	const [todos, setTodos] = useState([]);

  return (
    <div className={styles.app}>
		<Routes>
			<Route path = "/" element ={<MainPage todos = {todos} setTodos = {setTodos}/>}/>
			<Route path = "/task/:id" element ={<TaskPage todos = {todos} setTodos = {setTodos}/>}/>
			<Route path = "*" element ={<NotFoundPage/>}/>
		</Routes>      
    </div>
  );
}

export default App;

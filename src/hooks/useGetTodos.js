import { useEffect } from 'react';

export const useGetTodos = (setTodo) => {
useEffect(()=>{
	fetch('http://localhost:3005/todos')
	.then((loadedData)=> loadedData.json())
	.then((loadedTodo)=>{
		setTodo(loadedTodo);
	})
	}, [setTodo]);

}

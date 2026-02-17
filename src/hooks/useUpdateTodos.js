import { useState } from 'react';

export const useUpdateTodos = (setTodos) =>{

	const [isUpdating, setIsUpdating] = useState(false);
	const [inputValue, setInputValue] = useState('');
	const [error, setError] = useState(null);

	const handleInput = (event) => {
    setInputValue(event.target.value);
	setError(null);
  	};

	const updateSingleTodo = async (id) => {
		try{
			setIsUpdating(true);
		
			const newTaskText = inputValue.trim();

			if(!newTaskText || newTaskText === ''){
				throw new Error('Напишите текст для обновления задачи');
			}
		
		const response = await fetch(`http://localhost:3005/todos/${id}`, {
			method: 'PUT',
			headers: {'Content-Type': 'application/json; charset=utf-8'},
			body: JSON.stringify({
				title: newTaskText,
			})
		});

		if(!response.ok){
			throw new Error('Ошибка обновления задачи');
		}

		const updateTask = await response.json();

		setTodos((prevTodos) => {
			return prevTodos.map(todo => todo.id === id ? updateTask : todo)
		}
      );

		setInputValue('');
		return updateTask;
		} catch(error){
			setError(error.message || 'Ошибка обновления задачи');
			throw error;
		} finally{
			setIsUpdating(false);
		}
	};
	
	return {
    isUpdating,
    inputValue,
    handleInput,
	error,
	updateSingleTodo
  }
}

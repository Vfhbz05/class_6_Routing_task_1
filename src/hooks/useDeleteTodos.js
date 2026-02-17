import { useState } from 'react';

export const useDeleteTodos = (setTodos) =>{

	const [isDeleting, setIsDeleting] = useState('');
	const [errorDelete, setErrorDelete] = useState(null);
	
	const deleteSingleTodo = async (id) =>{
		try{
			setIsDeleting(true);

			const response = await fetch(`http://localhost:3005/todos/${id}`,{
				method: 'DELETE'
			});
			if(!response.ok){
				throw new Error ('Ошибка при удалении задачи');
			}

			setTodos((prevTodos) => {
				const newTodos = prevTodos.filter(todo => todo.id !== id);
				return newTodos;	
			})
		} catch (error){
			setErrorDelete(error.message || 'Ошибка при удалении задачи');
			throw error;
		} finally{
			setIsDeleting(false);
		}
	};

	return{
		deleteSingleTodo, isDeleting, errorDelete
	}
}

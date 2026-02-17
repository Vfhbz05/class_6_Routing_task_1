import { useState } from 'react';

export const useAddTodos = (setTodo) => {

	const [addValue, setAddValue] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [errorAdd, setErrorAdd] = useState(null);

	const onInput = (event) => {
		setAddValue(event.target.value);
	}

	const getAddObject = () => {
		console.log('Значение инпута добавления:', addValue);
			const userAddString = addValue;
			
			if(typeof addValue !== 'string' || addValue.length < 2){
				console.log('Неверный формат');
				setErrorAdd('Введите текст задачи');
				return null
			}
			return {
				title: userAddString.trim(),
			}
		}
		
		const requestAddTodo = () => {
			const addData = getAddObject(); 
			if(!addData) {
				return;
			}
			setIsLoading(true);
	
			fetch('http://localhost:3005/todos', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json; charset=utf-8'},
				body: JSON.stringify({
					title: addData.title,
				})
			})
			.then((rawResponse)=>rawResponse.json())
			.then((response)=>{
				console.log('Новая задача добавлена в список, ответ сервера:', response);
				setTodo(prevTodos => [...prevTodos, response]);
				setAddValue('');
			})
			.finally(()=>setIsLoading(false));
		}
		return {
			requestAddTodo, isLoading, onInput, addValue, errorAdd
		}
}

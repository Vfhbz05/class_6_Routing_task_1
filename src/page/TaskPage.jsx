import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';
import styles from '../App.module.css';
import { useUpdateTodos } from '../hooks/useUpdateTodos';
import { useDeleteTodos } from '../hooks/useDeleteTodos';

export const TaskPage = ({ todos, setTodos }) => {
	const {id} = useParams();
	const navigate = useNavigate();
	const [task, setTask] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);	


	const { isUpdating, inputValue, handleInput, updateSingleTodo, error: updateError } = useUpdateTodos(setTodos);

	const { deleteSingleTodo, isDeleting, errorDelete } = useDeleteTodos(setTodos);

  	useEffect(()=>{
		fetch(`http://localhost:3005/todos/${id}`)
		.then((response) =>{
			if(!response.ok){
				if (response.status === 404) {
						navigate('/404');
					}
				throw new Error('Задача не найдена');
			}
			return response.json();
		})
		.then((dataTask)=>{
			setTask(dataTask);
			setLoading(false);
		})
		.catch((er)=>{
			setError(er.message);
			setLoading(false);
		});
	}, [id]);

	const taskNumber = todos.findIndex(t=>t.id === id)+1;
	
	const handleUpdate = async () => {
		try{
			const updatedTask = await updateSingleTodo(id);	
				setTask(updatedTask);
		}
		catch(er){
			console.log('Не удалось обновить задачу', er);
		}
	};

	const handleDelete = async () => {
		try{
			await deleteSingleTodo(id);
			navigate('/', {replace: true});
		} catch(er){
			console.error('Ошибка удаления:', er);
		}
		
	};

	const goBack = () => {
		navigate(-1);
	};

	if(loading) {
		return <div className = {styles.loading}>Загрузка...</div>;
	}

	if(error || !task){
		return(
			<div className = {styles.errorPage}>
				<h2>Ошибка: {error || 'Задача не найдена'}</h2>
				<button onClick={goBack} className={styles.backButton}>Назад</button>
			</div>
		);
	}

	return (
		<div className = {styles.taskPage}>
			<button onClick={goBack} className={styles.backButton}>Назад</button>

			<div className = {styles.taskContent}>
				<h1>Задача №{taskNumber}</h1>
			</div>

			<div className={styles.taskFullText}>
				<h3>Полное описание:</h3>
				<p>{task.title}</p>
			</div>

			<div className={styles.upperBlock}>
				<div className={styles.uppdateBlock}>
				<h2>
					Чтобы обновить задачу, введите новый текст задачи
				</h2>
				<input
					 className={styles.input}
					type="text"
					value={inputValue}
					onChange={handleInput}
					placeholder="Пример: Сделать уборку на кухне"
				/>
				<button
					className={styles.updateBtn}
					disabled={isUpdating}
					onClick={handleUpdate}
				>
					{isUpdating ? 'Обновление...' : 'Обновить задачу'}
				</button>
				{updateError && <div className={styles.errorBlock}>{updateError}</div>}
				</div>
			</div>

			<div className={styles.deleteBlock}>
					<h2>
					Удалить задачу
					</h2>
					<button
					className={styles.deleteBtn}
					disabled={isDeleting}
					onClick={handleDelete}
					>
					{isDeleting ? 'Удаление...' : 'Удалить задачу'}
					</button>
					{errorDelete && (
					<div className={styles.errorBlock}>{errorDelete}</div>
					)}
        	</div>
		</div>
	)
}

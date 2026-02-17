import { useState } from 'react';
import styles from '../App.module.css';
import { TaskComponent } from '../components';
import { useGetTodos, useAddTodos, useSearchTodos } from '../hooks';

export const MainPage = ({todos, setTodos}) => {

  const [sortAlphvit, setSortAlphvit] = useState(false);


    useGetTodos(setTodos);
	const { requestAddTodo, isLoading, onInput, addValue, errorAdd } =
    useAddTodos(setTodos);
	const { search,  handleSearch, filteredTodos, clearSearch } = useSearchTodos();
	
	const filterResult = filteredTodos(todos, search);

	 let displayTodos;
	 
	 
	if (sortAlphvit) {
		displayTodos = [...filterResult].sort((a, b) => {
		return a.title.localeCompare(b.title);
		});
		} else {
			displayTodos = filterResult;
		}

	const toggleSort = () => {
		setSortAlphvit(!sortAlphvit);
	};

	return (
		<div className = {styles.mainPage}>
			<div className={styles.searchBlock}>
				<h2>Поиск задач</h2>
				<input
					className={styles.searchInput}
					type="text"
					value={search}
					onChange={handleSearch}
					placeholder="Введите текст для поиска..."
				/>
				{search && (
					<button className={styles.clearSearchBtn} onClick={clearSearch}>
					Очистить поиск
					</button>
				)}
			</div>
			
				
			<div className={styles.todoList}>
				<h1 className={styles.title}>Список задач:</h1>
				<button
					className={`${styles.sortBtn} ${
						sortAlphvit ? styles.sortBtnActive : ""
					}`}
					onClick={toggleSort}
				>
					{sortAlphvit ? "Отключить сортировку" : "Сортировать по алфавиту"}
				</button>
				<div className={styles.sortInfo}>
					{sortAlphvit ? "Сортировка по алфавиту" : "Без сортировки"}
				</div>
				{displayTodos.map(( task, index) => (
					<TaskComponent key={task.id} task = {task} index = {index}/>
				))}
			</div>
			<div className={styles.addBlock}>
				<h2>
				Чтобы добавить задачу в список, введите текст задачи в поле ниже
				</h2>
				<input
				className={styles.input2}
				type="text"
				value={addValue}
				onChange={onInput}
				placeholder="Пример: Сделать уборку на кухне"
				/>
				<button
				className={styles.addBtn}
				disabled={isLoading}
				onClick={requestAddTodo}
				>
				Добавить задачу
				</button>
				{errorAdd && <div className={styles.errorBlock}>{errorAdd}</div>}
			</div>					
		</div>
	);
};

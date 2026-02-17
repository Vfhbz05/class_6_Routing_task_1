import  styles from '../App.module.css';
import { Link } from 'react-router-dom';

export const TaskComponent = ({index, task}) => {
	const maxLengthText = 51;

	const cutText = (text) =>{
		if(text.length > maxLengthText){
		 return	text.slice(0, maxLengthText) + '...';
		}
		return text;
	}
return(
	<div className = {styles.todo}>
		<span className = {styles.number}>{index + 1}</span>
		<Link to = {`/task/${task.id}`} className = {styles.taskLink}> 
			{cutText(task.title)}
		</Link>
	</div>
	);
};

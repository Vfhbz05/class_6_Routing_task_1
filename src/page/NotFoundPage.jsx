import { useNavigate } from 'react-router-dom';
import styles from '../App.module.css';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.notFoundPage}>
      <h2>Страница не найдена</h2>
      <p>К сожалению, такая страница не существует.</p>
      <button onClick={() => navigate('/')} className={styles.homeButton}>
        Вернуться на главную
      </button>
    </div>
  );
};

import { Link } from 'react-router-dom';

function NotFoundPage(): React.JSX.Element {
  return (
    <div className="page page--gray page--main">
      <main className="page__main container">
        <h1>404. Страница не найдена</h1>
        <p>Извините, такой страницы не существует.</p>
        <Link to="/">Вернуться на главную страницу</Link>
      </main>
    </div>
  );
}

export default NotFoundPage;
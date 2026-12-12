
import { useEffect, useState } from 'react';

function HomePage() {
    const [goods, setGoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchGoods() {
            try {
                const response = await fetch(
                    'http://localhost:5000/api/goods'
                );

                if (!response.ok) {
                    throw new Error('Ошибка загрузки товаров');
                }

                const data = await response.json();
                setGoods(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchGoods();
    }, []);

    return (
        <main>
            <section className="hero">
                <div className="container hero__content">
                    <div>
                        <p className="hero__label">
                            МАГАЗИН СОВРЕМЕННОЙ ТЕХНИКИ
                        </p>

                        <h1>
                            Технологии,
                            <br />
                            которые меняют жизнь
                        </h1>

                        <p className="hero__description">
                            Открой для себя мир современных гаджетов
                            и выбери технику для своих задач.
                        </p>

                        <a href="/catalog" className="primary-button">
                            Перейти в каталог
                        </a>
                    </div>
                </div>
            </section>

            <section className="goods-section container">
                <div className="section-heading">
                    <div>
                        <p className="section-label">НАШ АССОРТИМЕНТ</p>
                        <h2>Популярные товары</h2>
                    </div>
                </div>

                {loading && <p>Загружаем товары...</p>}

                {error && <p className="error">{error}</p>}

                {!loading && !error && (
                    <div className="goods-grid">
                        {goods.map((good) => (
                            <article className="goods-card" key={good.id}>
                                <div className="goods-card__image">
                                    <img src={good.image} alt={good.name} />
                                </div>

                                <div className="goods-card__info">
                                    <h3>{good.name}</h3>

                                    <p className="goods-card__category">
                                        Электроника
                                    </p>

                                    <button className="goods-card__button">
                                        Подробнее
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default HomePage;
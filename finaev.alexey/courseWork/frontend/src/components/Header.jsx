
function Header() {
    return (
        <header className="header">
            <div className="container header__inner">
                <a href="/" className="logo">
                    GADGET<span>HUB</span>
                </a>

                <nav className="header__nav">
                    <a href="/">Главная</a>
                    <a href="/catalog">Каталог</a>
                    <a href="/orders">Мои заказы</a>
                </nav>

                <div className="header__actions">
                    <button className="header__button">
                        Войти
                    </button>

                    <button className="header__cart">
                        Корзина
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
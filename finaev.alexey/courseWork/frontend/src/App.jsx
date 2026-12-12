import Header from './components/Header';
import HomePage from './pages/HomePage';

function App() {
    return (
        <>
            <Header />
            <HomePage />

            <footer className="footer">
                <div className="container">
                    <p>© 2026 Gadget Hub. Все права защищены.</p>
                </div>
            </footer>
        </>
    );
}

export default App;
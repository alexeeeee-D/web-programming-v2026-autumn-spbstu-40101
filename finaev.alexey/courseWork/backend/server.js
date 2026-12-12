const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = 5000;

const GOODS_FILE = path.join(__dirname, 'data', 'goods.json');

app.use(cors());
app.use(express.json());

// Проверка работы сервера
app.get('/', (req, res) => {
    res.json({ message: 'Gadget Hub API работает!' });
});

// Получение списка товаров
app.get('/api/goods', async (req, res) => {
    try {
        const data = await fs.readFile(GOODS_FILE, 'utf-8');
        const goods = JSON.parse(data);

        const goodsWithImages = goods.map((good) => ({
            ...good,
            image: `/assets/images/goods/image_${good.id}.png`
        }));

        res.json(goodsWithImages);
    } catch (error) {
        console.error('Ошибка чтения товаров:', error);

        res.status(500).json({
            message: 'Не удалось получить список товаров'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
const axios = require('axios');

const API_URL = 'https://history.muffinlabs.com/date';

const getDayInfo = async (req, res) => {
  let month, day;

  // Определяем, откуда брать месяц и день
  if (req.params.month && req.params.day) {
    month = req.params.month;
    day = req.params.day;
  } else if (req.query.month && req.query.day) {
    month = req.query.month;
    day = req.query.day;
  } else {
    return res.status(400).json({
      error: 'Обязательно укажите month и day (через query или params)'
    });
  }

  try {
    const response = await axios.get(`${API_URL}/${month}/${day}`);
    const data = response.data.data;

    // Формируем красивый ответ
    res.json({
      date: response.data.date,
      url: response.data.url,
      events: data.Events.slice(0, 10),    // топ-10 событий
      births: data.Births.slice(0, 7),
      deaths: data.Deaths.slice(0, 7)
    });
  } catch (error) {
    console.error('Ошибка при запросе к внешнему API:', error.message);
    res.status(500).json({ error: 'Не удалось получить данные о дне' });
  }
};

module.exports = { getDayInfo };
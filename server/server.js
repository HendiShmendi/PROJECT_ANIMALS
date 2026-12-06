require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET не задан в .env');
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Требуется авторизация' });
  }

  jwt.verify(token, JWT_SECRET, (error, decoded) => {
    if (error) {
      return res.status(403).json({ error: 'Недействительный или просроченный токен' });
    }

    req.userId = decoded.userId;
    next();
  });
}

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'CatZhanulka API работает',
  });
});

app.get('/api/db-check', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1 AS result');

    res.json({
      status: 'ok',
      database: 'connected',
      result: rows[0].result,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Не удалось подключиться к базе данных',
    });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    password.length < 8
  ) {
    return res.status(400).json({
      error: 'Укажи имя, корректный email и пароль минимум из 8 символов',
    });
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(password, 12);

    const [result] = await connection.execute(
      `INSERT INTO users (name, email, password_hash)
       VALUES (?, ?, ?)`,
      [name.trim(), normalizedEmail, passwordHash]
    );

    if (result.insertId === 1) {
      await connection.execute(
        'UPDATE pets SET user_id = ? WHERE user_id IS NULL',
        [result.insertId]
      );

      await connection.execute(
        'UPDATE reminders SET user_id = ? WHERE user_id IS NULL',
        [result.insertId]
      );
    }

    await connection.commit();

    const token = jwt.sign(
      { userId: result.insertId },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.status(201).json({
      message: 'Регистрация успешна',
      token,
      user: {
        id: result.insertId,
        name: name.trim(),
        email: normalizedEmail,
      },
    });
  } catch (error) {
    await connection.rollback();

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        error: 'Пользователь с таким email уже существует',
      });
    }

    res.status(500).json({ error: 'Ошибка регистрации' });
  } finally {
    connection.release();
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !email.trim() ||
    !password
  ) {
    return res.status(400).json({
      error: 'Укажи email и пароль',
    });
  }

  try {
    const [users] = await db.execute(
      'SELECT id, name, email, password_hash FROM users WHERE email = ?',
      [email.trim().toLowerCase()]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    const user = users[0];
    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    const token = jwt.sign(
      { userId: user.id },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      message: 'Вход выполнен успешно',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка входа' });
  }
});

app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const [users] = await db.execute(
      'SELECT id, name, email FROM users WHERE id = ?',
      [req.userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения профиля' });
  }
});

app.get('/api/pets', authenticateToken, async (req, res) => {
  try {
    const [pets] = await db.execute(
      'SELECT * FROM pets WHERE user_id = ? ORDER BY id',
      [req.userId]
    );

    res.json(pets);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения питомцев' });
  }
});

app.get('/api/pets/:id', authenticateToken, async (req, res) => {
  try {
    const [pets] = await db.execute(
      'SELECT * FROM pets WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (pets.length === 0) {
      return res.status(404).json({ error: 'Питомец не найден' });
    }

    res.json(pets[0]);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения питомца' });
  }
});

app.get('/api/reminders', authenticateToken, async (req, res) => {
  try {
    const [reminders] = await db.execute(
      'SELECT * FROM reminders WHERE user_id = ? ORDER BY reminder_date',
      [req.userId]
    );

    res.json(reminders);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения напоминаний' });
  }
});

app.post('/api/reminders', authenticateToken, async (req, res) => {
  try {
    const { title, description, reminder_date } = req.body;

    if (
      typeof title !== 'string' ||
      !title.trim() ||
      !reminder_date
    ) {
      return res.status(400).json({
        error: 'Название и дата напоминания обязательны',
      });
    }

    const [result] = await db.execute(
      `INSERT INTO reminders
       (title, description, reminder_date, user_id)
       VALUES (?, ?, ?, ?)`,
      [title.trim(), description || null, reminder_date, req.userId]
    );

    const [rows] = await db.execute(
      'SELECT * FROM reminders WHERE id = ? AND user_id = ?',
      [result.insertId, req.userId]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка создания напоминания' });
  }
});

app.patch('/api/reminders/:id', authenticateToken, async (req, res) => {
  try {
    const { is_completed } = req.body;

    if (typeof is_completed !== 'boolean') {
      return res.status(400).json({
        error: 'Передай is_completed со значением true или false',
      });
    }

    const [existing] = await db.execute(
      'SELECT id FROM reminders WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (existing.length === 0) {
      return res.status(404).json({ error: 'Напоминание не найдено' });
    }

    await db.execute(
      'UPDATE reminders SET is_completed = ? WHERE id = ? AND user_id = ?',
      [is_completed, req.params.id, req.userId]
    );

    const [rows] = await db.execute(
      'SELECT * FROM reminders WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка изменения напоминания' });
  }
});

app.delete('/api/reminders/:id', authenticateToken, async (req, res) => {
  try {
    const [result] = await db.execute(
      'DELETE FROM reminders WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Напоминание не найдено' });
    }

    res.json({ message: 'Напоминание удалено' });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка удаления напоминания' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`CatZhanulka API запущен на порту ${PORT}`);
});

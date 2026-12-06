import * as SQLite from 'expo-sqlite';
import type { Reminder } from '../models/Reminder';

const dbPromise = SQLite.openDatabaseAsync('catzhanulka.db');

export async function initRemindersDatabase() {
  const db = await dbPromise;

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS reminders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      date TEXT NOT NULL
    );
  `);
}

export async function getReminders(): Promise<Reminder[]> {
  const db = await dbPromise;

  return db.getAllAsync<Reminder>(
    'SELECT * FROM reminders ORDER BY id DESC;'
  );
}

export async function addReminder(
  title: string,
  subtitle: string
): Promise<void> {
  const db = await dbPromise;

  await db.runAsync(
    'INSERT INTO reminders (title, subtitle, date) VALUES (?, ?, ?);',
    [title, subtitle, 'Добавлено']
  );
}
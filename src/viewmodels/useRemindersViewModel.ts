import { useCallback, useEffect, useState } from 'react';

import {
  addReminder,
  getReminders,
  initRemindersDatabase,
} from '../data/ReminderRepository';

import type { Reminder } from '../models/Reminder';
import { validateReminder } from '../utils/reminderValidation';

export function useRemindersViewModel() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshReminders = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      await initRemindersDatabase();
      const data = await getReminders();
      setReminders(data);
    } catch {
      setError('Не удалось загрузить события.');
    } finally {
      setLoading(false);
    }
  }, []);

  const createReminder = async (title: string, description: string) => {
    if (!validateReminder(title, description)) {
      return false;
    }

    try {
      await addReminder(title.trim(), description.trim());
      await refreshReminders();
      return true;
    } catch {
      setError('Не удалось сохранить событие.');
      return false;
    }
  };

  useEffect(() => {
    refreshReminders();
  }, [refreshReminders]);

  return {
    reminders,
    loading,
    error,
    refreshReminders,
    createReminder,
  };
}
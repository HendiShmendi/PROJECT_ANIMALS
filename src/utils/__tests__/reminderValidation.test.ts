import { validateReminder } from '../reminderValidation';

describe('Проверка данных напоминания', () => {
  test('корректные название и описание проходят проверку', () => {
    expect(validateReminder('Покормить кошку', 'Вечером')).toBe(true);
  });

  test('пустое название не проходит проверку', () => {
    expect(validateReminder('', 'Дать корм')).toBe(false);
  });

  test('пустое описание не проходит проверку', () => {
    expect(validateReminder('Купить корм', '')).toBe(false);
  });

  test('строки из пробелов не проходят проверку', () => {
    expect(validateReminder('   ', '   ')).toBe(false);
  });
});

const ticketCalculator = require('./ticketCalculator');

describe('ticketCalculator', () => {

  // 🔹 1. Расчет без перевеса (эконом)
  test('эконом-класс без перевеса (<=20 кг)', () => {
    const result = ticketCalculator(100, 20, 'economy');
    expect(result.total).toBe(100);
  });

  // 🔹 2. Расчет с перевесом
  test('эконом-класс с перевесом (>20 кг)', () => {
    const result = ticketCalculator(100, 25, 'economy');
    expect(result.total).toBe(130); // +30
  });

  // 🔹 3. Бизнес-класс без перевеса
  test('бизнес-класс без перевеса', () => {
    const result = ticketCalculator(100, 10, 'business');
    expect(result.total).toBe(150); // *1.5
  });

  // 🔹 4. Бизнес + перевес (комбинированный кейс)
  test('бизнес-класс с перевесом', () => {
    const result = ticketCalculator(100, 25, 'business');
    expect(result.total).toBe(195); 
    // (100 + 30) * 1.5
  });

  // 🔹 5. Проверка минимального тарифа
  test('ошибка при цене ниже минимальной', () => {
    expect(() => {
      ticketCalculator(40, 10);
    }).toThrow('Минимальная стоимость билета');
  });

  // 🔹 6. Проверка отрицательного багажа
  test('ошибка при отрицательном весе багажа', () => {
    expect(() => {
      ticketCalculator(100, -5);
    }).toThrow('Вес багажа не может быть отрицательным');
  });

});
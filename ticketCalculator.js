function calculateTicketPrice(basePrice, baggageWeight, classType = 'economy') {
  const MIN_PRICE = 50;
  const EXTRA_BAGGAGE_FEE = 30;
  const BUSINESS_COEFF = 1.5;

  if (basePrice < MIN_PRICE) {
    throw new Error(`Минимальная стоимость билета — ${MIN_PRICE}`);
  }

  if (baggageWeight < 0) {
    throw new Error('Вес багажа не может быть отрицательным');
  }

  let total = basePrice;

  if (baggageWeight > 20) {
    total += EXTRA_BAGGAGE_FEE;
  }

  if (classType === 'business') {
    total *= BUSINESS_COEFF;
  }

  return {
    total,
    classType,
    baggageWeight
  };
}

module.exports = calculateTicketPrice;
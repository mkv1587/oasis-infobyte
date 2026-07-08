const input = document.getElementById('temp-input');
const fromUnit = document.getElementById('from-unit');
const toUnit = document.getElementById('to-unit');
const convertBtn = document.getElementById('convert-btn');
const errorMsg = document.getElementById('error-msg');
const resultValue = document.getElementById('result-value');

const unitSymbols = { C: '°C', F: '°F', K: 'K' };

function toCelsius(value, unit) {
  if (unit === 'C') return value;
  if (unit === 'F') return (value - 32) * (5 / 9);
  if (unit === 'K') return value - 273.15;
}

function fromCelsius(celsius, unit) {
  if (unit === 'C') return celsius;
  if (unit === 'F') return celsius * (9 / 5) + 32;
  if (unit === 'K') return celsius + 273.15;
}

function showError(message) {
  errorMsg.textContent = message;
  input.classList.add('invalid');
  resultValue.textContent = '—';
}

function clearError() {
  errorMsg.textContent = '';
  input.classList.remove('invalid');
}

function convert() {
  const raw = input.value.trim();

  if (raw === '') {
    showError('Please enter a temperature.');
    return;
  }

  const value = Number(raw);

  if (Number.isNaN(value)) {
    showError('That\'s not a valid number.');
    return;
  }

  const from = fromUnit.value;
  const to = toUnit.value;

  // Validate against absolute zero
  const celsiusValue = toCelsius(value, from);
  if (celsiusValue < -273.15) {
    showError('Temperature is below absolute zero.');
    return;
  }

  clearError();

  const result = fromCelsius(celsiusValue, to);
  resultValue.textContent = `${result.toFixed(2)} ${unitSymbols[to]}`;
}

convertBtn.addEventListener('click', convert);

input.addEventListener('input', clearError);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') convert();
});

// Prevent selecting the same unit for "from" and "to" confusingly (optional UX nicety)
fromUnit.addEventListener('change', () => {
  if (fromUnit.value === toUnit.value) {
    const options = ['C', 'F', 'K'].filter(u => u !== fromUnit.value);
    toUnit.value = options[0];
  }
});

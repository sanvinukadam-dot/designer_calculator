// Simple adder with validation and keyboard support
document.addEventListener('DOMContentLoaded', () => {
  const a = document.getElementById('a');
  const b = document.getElementById('b');
  const addBtn = document.getElementById('addBtn');
  const clearBtn = document.getElementById('clearBtn');
  const result = document.getElementById('result');

  function formatNumber(n) {
    // show as integer if whole, otherwise show up to 10 decimal places trimmed
    if (Number.isInteger(n)) return String(n);
    return parseFloat(n.toFixed(10)).toString();
  }

  function showResult(text) {
    result.textContent = text;
  }

  function calculate() {
    const aVal = a.value.trim();
    const bVal = b.value.trim();

    if (aVal === '' || bVal === '') {
      showResult('Result: please enter both numbers.');
      return;
    }

    const n1 = Number(aVal);
    const n2 = Number(bVal);

    if (Number.isNaN(n1) || Number.isNaN(n2)) {
      showResult('Result: invalid number.');
      return;
    }

    const sum = n1 + n2;
    showResult('Result: ' + formatNumber(sum));
  }

  addBtn.addEventListener('click', calculate);

  clearBtn.addEventListener('click', () => {
    a.value = '';
    b.value = '';
    showResult('Result: —');
    a.focus();
  });

  // allow Enter to trigger add when focus in inputs
  [a, b].forEach(input => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        calculate();
      }
    });
  });
});

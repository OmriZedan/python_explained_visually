const exampleTraces = {
  'leap-years': {
    fields: [['Year', '2100']],
    code: 'def is_leap_year(year):\n    return year % 4 == 0 and (\n        year % 100 != 0 or year % 400 == 0\n    )',
    run([year]) {
      if (!/^[0-9]{1,30}$/.test(year) || BigInt(year) === 0n) throw Error('Enter a positive year of up to 30 digits.');
      const n = BigInt(year);
      const by4 = n % 4n === 0n;
      const by100 = n % 100n === 0n;
      const by400 = n % 400n === 0n;
      return {
        call: `is_leap_year(${n})`,
        steps: [
          ['Divisible by 4?', `${n} % 4 = ${n % 4n}`],
          ['Century exception', !by4 ? 'Skipped because the first condition is false' :
            by100 ? `Century year · remainder by 400 is ${n % 400n}` : 'Not a century year'],
        ],
        output: by4 && (!by100 || by400) ? 'True' : 'False',
      };
    },
  },
  triangular: {
    fields: [['Target', '25']],
    code: 'def next_triangular_number(num):\n    row, total = 0, 0\n    while total < num:\n        row += 1\n        total += row\n    return total',
    run([value]) {
      const target = traceInteger(value, 10000);
      let total = 0;
      let row = 0;
      const additions = [];
      while (total < target) {
        const previous = total;
        total += ++row;
        additions.push([`Add row ${row}`, `${previous} + ${row} = ${total}`]);
      }
      return {
        call: `next_triangular_number(${target})`,
        steps: summarizeTrace(additions).concat([['Stop condition', `${total} ≥ ${target}`]]),
        output: String(total),
      };
    },
  },
  fibonacci: {
    fields: [['Even term number', '5']],
    code: 'def even_fibonacci(n):\n    a, b = 0, 1\n    count = 0\n    while True:\n        if a % 2 == 0:\n            count += 1\n            if count == n:\n                return a\n        a, b = b, a + b',
    run([value]) {
      const target = traceInteger(value, 50);
      let a = 0n;
      let b = 1n;
      let count = 0;
      const terms = [];
      while (true) {
        if (a % 2n === 0n) {
          count += 1;
          terms.push([`Even term ${count}`, String(a)]);
          if (count === target) break;
        } else {
          terms.push(['Skip odd term', String(a)]);
        }
        [a, b] = [b, a + b];
      }
      return { call: `even_fibonacci(${target})`, steps: summarizeTrace(terms), output: String(a) };
    },
  },
  none: {
    fields: [['Purchase price', '10'], ['Category', '', ['other', 'fruit', 'vegetable']], ['Days until expiry', '', 'Blank uses None']],
    code: 'def end_price(price, category="other", days=None):\n    gross = price * 1.1\n    if days is not None:\n        if days <= 1:\n            gross *= 0.4\n        elif days <= 3:\n            gross *= 0.7\n    if category not in ("fruit", "vegetable"):\n        gross *= 1.17\n    return gross',
    run([priceText, category, daysText]) {
      const price = Number(priceText);
      if (!/^\d+(\.\d{1,2})?$/.test(priceText) || price > 1000000) {
        throw Error('Enter a price from 0 to 1,000,000 with up to two decimal places.');
      }
      if (daysText && !/^[+-]?\d{1,12}$/.test(daysText)) throw Error('Expiry days must be a whole number or blank.');
      const days = daysText === '' ? null : Number(daysText);
      const discount = days === null || days > 3 ? 0 : days <= 1 ? 60 : 30;
      const vat = !category || category === 'other' ? 17 : 0;
      const markedUp = price * 1.1;
      const gross = markedUp * (1 - discount / 100);
      const args = [price];
      if (category) args.push(`category="${category}"`);
      if (days !== null) args.push(`days=${days}`);
      return {
        call: `end_price(${args.join(', ')})`,
        steps: [
          ['Add 10% profit', markedUp.toFixed(2)],
          ['Apply discount', `${days === null ? 'None → ' : ''}${discount}% off → ${gross.toFixed(2)}`],
          ['Apply VAT', `${category || 'other'} → ${vat}%`],
        ],
        output: (gross * (1 + vat / 100)).toFixed(2),
      };
    },
    format: '.2f',
  },
  euler: {
    fields: [['Precision', '0.1']],
    code: 'def e_approximation(precision):\n    total = term = 1\n    n = 1\n    while term / n > precision / 2:\n        term /= n\n        total += term\n        n += 1\n    return total',
    run([value]) {
      const precision = Number(value);
      if (!/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value) || precision < 1e-12 || precision > 1) {
        throw Error('Enter a precision from 0.000000000001 to 1.');
      }
      let total = 1;
      let term = 1;
      let n = 1;
      const sums = [['Start with 1/0!', '1']];
      while (term / n > precision / 2) {
        term /= n;
        total += term;
        sums.push([`Add 1/${n}!`, `Total ≈ ${total.toPrecision(12)}`]);
        n += 1;
      }
      return {
        call: `e_approximation(${precision})`,
        steps: summarizeTrace(sums).concat([['Next term ≤ precision / 2', `${(term / n).toExponential(4)} ≤ ${(precision / 2).toExponential(4)}`]]),
        output: String(Number(total.toFixed(6))),
      };
    },
    rounded: true,
  },
};

function traceInteger(value, max) {
  const number = Number(value);
  if (!/^\d+$/.test(value) || number < 1 || number > max) throw Error(`Enter a whole number from 1 to ${max}.`);
  return number;
}

function summarizeTrace(steps) {
  if (steps.length <= 7) return steps;
  return [...steps.slice(0, 4), ['Intermediate steps', `${steps.length - 6} steps omitted`], ...steps.slice(-2)];
}

function labExercise(title, prompt, starter, check, expected, files) {
  return { title, prompt, starter, check, expected, files };
}

function listText(items) {
  return `[${items.map((item) => Array.isArray(item) ? listText(item) : item).join(', ')}]`;
}

function parseIntegerList(text) {
  if (!text) return [];
  const tokens = text.split(',').map((token) => token.trim());
  if (tokens.length > 12 || tokens.some((token) => !/^[+-]?\d{1,6}$/.test(token))) {
    throw Error('Enter up to 12 comma-separated whole numbers with at most six digits each.');
  }
  return tokens.map(Number);
}

function functionExercise(title, prompt, signature, expressions, expected) {
  return labExercise(title, prompt, `def ${signature}:\n    pass\n`, expressions.map((expression) => `print(${expression})`).join('\n'), expected);
}

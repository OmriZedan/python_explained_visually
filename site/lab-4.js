const lab4Subjects = [
  {
    id: 'warm-up', title: 'Warm-up · Values and replacement', heading: 'Change the list in place.',
    concept: 'Replacing a list item changes the original list. A separate return value can tell you how many replacements happened.',
    model: 'Watch an in-place update',
    trace: {
      fields: [['List (integers or None)', '1, None, 4, -1, None'], ['Replacement', '0']],
      code: 'def replace_nones(lst, x):\n    count = 0\n    for i in range(len(lst)):\n        if lst[i] is None:\n            lst[i] = x\n            count += 1\n    return count\n\ndef trace_replacement(lst, x):\n    count = replace_nones(lst, x)\n    return count, lst',
      run([text, replacement]) {
        const parts = text ? text.split(',').map((item) => item.trim()) : [];
        if (parts.length > 8) throw Error('Enter up to eight comma-separated items.');
        const items = parts.map((item) => item === 'None' ? 'None' : parseLab4Integer(item));
        const value = parseLab4Integer(replacement);
        const changed = [...items];
        const steps = [];
        let count = 0;
        for (const [index, item] of items.entries()) {
          if (item === 'None') {
            changed[index] = value;
            count += 1;
            steps.push([`Replace index ${index}`, listText(changed)]);
          } else {
            steps.push([`Keep index ${index}`, String(item)]);
          }
        }
        return {
          call: `trace_replacement(${listText(items)}, ${value})`,
          steps: summarizeTrace([...steps, ['Replacements', String(count)]]),
          output: `(${count}, ${listText(changed)})`,
        };
      },
    },
    exercises: [
      labExercise('Parse a comma-separated integer', 'Implement value(s). Remove thousands separators, then return the integer.',
        'def value(s):\n    pass\n', 'print(value("1,250,000"))\nprint(value("-4,200"))', '1250000\n-4200'),
      labExercise('Check evenness with bits', 'Implement is_even(n) for positive integers. Use a bitwise operator instead of %.',
        'def is_even(n):\n    pass\n', 'print(is_even(4))\nprint(is_even(7))', 'True\nFalse'),
      labExercise('Replace None in place', 'Change every None in lst to x and return how many items changed. Keep the original list object.',
        'def replace_nones(lst, x):\n    pass\n', 'lst = [1, None, 4, -1, None]\nprint(replace_nones(lst, 0))\nprint(lst)\nprint(replace_nones(lst, 3))', '2\n[1, 0, 4, -1, 0]\n0'),
      labExercise('Make a replacement copy', 'Use d to replace matching items. Return a new list and leave the original as it was.',
        'def replace(lst, d):\n    pass\n', 'board = ["x", "o", " ", "o", "x"]\nprint(replace(board, {"x": "1", "o": "0"}))\nprint(board)', "['1', '0', ' ', '0', '1']\n['x', 'o', ' ', 'o', 'x']"),
    ],
  },
  {
    id: 'for-loops', title: '1 · For loops over collections', heading: 'Keep the items at selected indexes.',
    concept: 'To take every kth element, start at index 0 and advance by k. The selected values form a new list.',
    model: 'Trace the selected indexes',
    trace: {
      fields: [['Sequence', '1, 2, 3, 4, 5'], ['Step k', '2']],
      code: 'def take_every(k, seq):\n    result = []\n    for index in range(0, len(seq), k):\n        result.append(seq[index])\n    return result',
      run([text, stride]) {
        const seq = parseIntegerList(text);
        const k = traceInteger(stride, 1000);
        const result = [];
        const steps = [];
        for (let index = 0; index < seq.length; index += k) {
          result.push(seq[index]);
          steps.push([`Read index ${index}`, listText(result)]);
        }
        return { call: `take_every(${k}, ${listText(seq)})`, steps: summarizeTrace(steps), output: listText(result) };
      },
    },
    exercises: [
      labExercise('Take every kth item', 'Return a list containing the first item and then each kth item. Accept any sequence, including a range or string.',
        'def take_every(k, seq):\n    pass\n', 'print(take_every(2, [1, 2, 3, 4, 5]))\nprint(take_every(3, range(1, 9)))\nprint(take_every(2, "What is going on?"))', "[1, 3, 5]\n[1, 4, 7]\n['W', 'a', ' ', 's', 'g', 'i', 'g', 'o', '?']"),
      labExercise('Find consecutive differences', 'Subtract each element from the element immediately after it. Return the differences in order.',
        'def deltas(seq):\n    pass\n', 'print(deltas([1, 2, 3]))\nprint(deltas([-1, 1, -1]))\nprint(deltas([5]))', '[1, 1]\n[2, -2]\n[]'),
      labExercise('Choose the maximum at each index', 'Given two equal-length sequences, return the larger value at each index.',
        'def elementwise_max(seq1, seq2):\n    pass\n', 'print(elementwise_max([1, 2, 3, 4], [2, 2, 2, 2]))\nprint(elementwise_max([10, 20, 30], [float("inf")] * 3))', '[2, 2, 3, 4]\n[inf, inf, inf]'),
      labExercise('Count above a threshold', 'Count the values strictly greater than x. Accept any collection.',
        'def count_greater_than(x, coll):\n    pass\n', 'print(count_greater_than(5, [4, 5, 9, 10]))\nprint(count_greater_than(float("-inf"), []))\nprint(count_greater_than(0, {-100, 1, -2}))', '2\n0\n1'),
    ],
  },
  {
    id: 'from-place-value', title: '2 · Place value to fractions', heading: 'Read a numeral in any base.',
    concept: 'Multiply by the base before adding the next digit. Reading across the radix point also grows the denominator. Reduce the final pair with the greatest common divisor.',
    model: 'Build the numerator and denominator',
    trace: {
      fields: [['Radix string', '101.101'], ['Base', '2']],
      code: 'from math import gcd\n\ndef fraction_from_radix_string(text, base=10):\n    whole, fraction = text.split(".")\n    numerator = 0\n    for symbol in whole + fraction:\n        numerator = numerator * base + int(symbol, base)\n    denominator = base ** len(fraction)\n    factor = gcd(numerator, denominator)\n    return numerator // factor, denominator // factor',
      run([text, baseText]) {
        const base = lab4Base(baseText);
        const normalized = text.toUpperCase();
        if (!/^[0-9A-F]{0,10}\.[0-9A-F]{1,10}$/.test(normalized)) {
          throw Error('Enter a radix point and up to ten digits on either side, for example A.F.');
        }
        const [whole, fraction] = normalized.split('.');
        let numerator = 0n;
        const steps = [];
        for (const symbol of whole + fraction) {
          const digit = digitSymbols.indexOf(symbol);
          if (digit >= base) throw Error(`Digit ${symbol} is outside base ${base}.`);
          const next = numerator * BigInt(base) + BigInt(digit);
          steps.push([`Read digit ${symbol}`, `${numerator} × ${base} + ${digit} = ${next}`]);
          numerator = next;
        }
        const denominator = BigInt(base) ** BigInt(fraction.length);
        const factor = commonDivisor(numerator, denominator);
        return {
          call: `fraction_from_radix_string(${JSON.stringify(normalized)}, ${base})`,
          steps: [...summarizeTrace(steps), ['Set denominator', `${base}^${fraction.length} = ${denominator}`], ['Reduce the fraction', `Divide both by ${factor}`]],
          output: `(${numerator / factor}, ${denominator / factor})`,
        };
      },
    },
    exercises: [
      labExercise('Read integer digits', 'Implement integer_from_digits(digits, base=10). The list starts with the most significant digit.',
        'def integer_from_digits(digits, base=10):\n    pass\n', 'print(integer_from_digits([3, 4, 5]))\nprint(integer_from_digits([1, 1, 0, 1], base=2))\nprint(integer_from_digits([1, 5, 2], base=8))', '345\n13\n106'),
      labExercise('Reduce fractional digits', 'Convert only the digits after the radix point. Return a reduced pair of integers (numerator, denominator). You can use math.gcd.',
        'from math import gcd\n\ndef fraction_from_digits(digits, base=10):\n    pass\n', 'print(fraction_from_digits([5]))\nprint(fraction_from_digits([2, 5]))\nprint(fraction_from_digits([0, 1, 1], base=2))\nprint(fraction_from_digits([1, 4], base=8))', '(1, 2)\n(1, 4)\n(3, 8)\n(3, 16)'),
      labExercise('Parse a radix string', 'Read the digits on both sides of the point. Use the supplied symbol lookup for 0–9 and A–F and return a reduced pair. You can bring in your earlier helpers.',
        'from math import gcd\n\ndigit_values = {symbol: value for value, symbol in enumerate("0123456789ABCDEF")}\n\ndef fraction_from_radix_string(string, base=10):\n    pass\n', 'print(fraction_from_radix_string("10.5"))\nprint(fraction_from_radix_string("101.101", base=2))\nprint(fraction_from_radix_string("A.F", base=16))', '(21, 2)\n(45, 8)\n(175, 16)'),
    ],
  },
  {
    id: 'to-place-value', title: '3 · Fractions to place value', heading: 'Generate digits from a fraction.',
    concept: 'For each fractional digit, multiply the remainder by the base, then divide by the denominator. The quotient is the next digit and the remainder feeds the following step.',
    model: 'Watch long division produce digits',
    trace: {
      fields: [['Numerator', '31'], ['Denominator', '3'], ['Base', '16'], ['Max fractional digits', '2']],
      code: 'def radix_string(num, denum=1, base=10, max_digits=10):\n    symbols = "0123456789ABCDEF"\n    sign = "-" if num < 0 else ""\n    whole, remainder = divmod(abs(num), denum)\n    left = ""\n    while whole:\n        whole, digit = divmod(whole, base)\n        left = symbols[digit] + left\n    right = ""\n    while remainder and len(right) < max_digits:\n        digit, remainder = divmod(remainder * base, denum)\n        right += symbols[digit]\n    return sign + left + "." + (right or "0")',
      run([numText, denumText, baseText, limitText]) {
        const num = parseLab4Integer(numText);
        const denum = traceInteger(denumText, 1000000);
        const base = lab4Base(baseText);
        const limit = traceInteger(limitText, 16);
        let whole = Math.floor(Math.abs(num) / denum);
        let remainder = Math.abs(num) % denum;
        const steps = [['Split into whole part and remainder', `${whole}, remainder ${remainder}`]];
        let left = '';
        while (whole) {
          const digit = whole % base;
          left = digitSymbols[digit] + left;
          const next = Math.floor(whole / base);
          steps.push(['Whole digit (read right to left)', `${whole} ÷ ${base} → ${next}, digit ${digitSymbols[digit]}`]);
          whole = next;
        }
        let right = '';
        while (remainder && right.length < limit) {
          const scaled = remainder * base;
          const digit = Math.floor(scaled / denum);
          remainder = scaled % denum;
          right += digitSymbols[digit];
          steps.push(['Next fractional digit', `${scaled} ÷ ${denum} → digit ${digitSymbols[digit]}, remainder ${remainder}`]);
        }
        steps.push(['Stop', remainder ? 'Reached the digit limit' : 'Remainder is zero']);
        return {
          call: `radix_string(${num}, ${denum}, ${base}, ${limit})`,
          steps: summarizeTrace(steps),
          output: `${num < 0 ? '-' : ''}${left}.${right || '0'}`,
        };
      },
    },
    exercises: [
      labExercise('Produce whole-number digits', 'Return the digits of a positive integer from most significant to least significant in the given base.',
        'def integer_digits(n, base=10):\n    pass\n', 'print(integer_digits(101))\nprint(integer_digits(10, base=2))\nprint(integer_digits(260, base=16))\nprint(integer_digits(80, base=8))', '[1, 0, 1]\n[1, 0, 1, 0]\n[1, 0, 4]\n[1, 2, 0]'),
      labExercise('Generate fractional digits', 'Return the fractional digits of num / denum. Stop when the remainder reaches zero or max_digits digits have been produced. Keep zeros that occur before later nonzero digits.',
        'def fractional_digits(num, denum, base=10, max_digits=10):\n    pass\n', 'print(fractional_digits(2, 8))\nprint(fractional_digits(2, 8, base=2))\nprint(fractional_digits(4, 5, base=16, max_digits=4))', '[2, 5]\n[0, 1]\n[12, 12, 12, 12]'),
      labExercise('Format a radix string', 'Convert a signed fraction into a radix string. Use uppercase A–F as needed. Follow the handout’s formatting: .5 for one half, and a fractional zero for a whole number.',
        'digit_symbols = "0123456789ABCDEF"\n\ndef radix_string(num, denum=1, base=10, max_digits=10):\n    pass\n', 'print(radix_string(2))\nprint(radix_string(-2, base=2))\nprint(radix_string(2, 4))\nprint(radix_string(5, 4))\nprint(radix_string(21, 16, base=2))\nprint(radix_string(31, 3, base=16, max_digits=2))', '2.0\n-10.0\n.5\n1.25\n1.0101\nA.55'),
    ],
  },
  {
    id: 'tables', title: 'Bonus 4 · Tables', heading: 'Turn columns into rows.',
    concept: 'A transpose takes the first column as its first row, the second column as its second row, and so on. That also gives you a way to reuse row sums for column sums.',
    model: 'Build the transposed table',
    trace: {
      fields: [['Rows (semicolon separated)', '1,2,3;4,5,6']],
      code: 'def transposed(tab):\n    if not tab:\n        return []\n    result = []\n    for column in range(len(tab[0])):\n        row = []\n        for original_row in tab:\n            row.append(original_row[column])\n        result.append(row)\n    return result',
      run([input]) {
        const rows = input ? input.split(';').map((row) => parseIntegerList(row.trim())) : [];
        const columns = rows[0]?.length ?? 0;
        if (rows.length > 8 || columns > 8 || rows.some((row) => row.length !== columns)) {
          throw Error('Use up to eight rows and eight columns, with the same number of entries in each row.');
        }
        const table = Array.from({ length: columns }, (_, index) => rows.map((row) => row[index]));
        return {
          call: `transposed(${listText(rows)})`,
          steps: summarizeTrace(table.map((row, index) => [`Column ${index} becomes a row`, listText(row)])),
          output: listText(table),
        };
      },
    },
    exercises: [
      labExercise('Sum each row', 'Return one sum per row in the input table.',
        'def row_sums(tab):\n    pass\n', 'print(row_sums([[3, 9], [1, 2], [-7, 3]]))\nprint(row_sums([]))', '[12, 3, -4]\n[]'),
      labExercise('Transpose the table', 'Swap the rows and columns. Return a new table, including an empty list for an empty input.',
        'def transposed(tab):\n    pass\n', 'print(transposed([[1, 2, 3], [4, 5, 6]]))\nprint(transposed([[1, 2], [3, 4], [5, 6]]))\nprint(transposed([]))', '[[1, 4], [2, 5], [3, 6]]\n[[1, 3, 5], [2, 4, 6]]\n[]'),
      labExercise('Sum each column', 'Return one sum per column. Consider reusing your row_sums and transposed functions.',
        'def column_sums(tab):\n    pass\n', 'print(column_sums([[3, 9], [1, 2], [-7, 3]]))\nprint(column_sums([[1, 8, 0], [3, 2, 5]]))', '[-3, 14]\n[4, 10, 5]'),
      labExercise('Aggregate a slice of rows', 'Return a new table with rows from start (inclusive) to stop (exclusive) replaced by one row of column sums. Keep rows outside the slice in order.',
        'def aggregated(tab, start, stop):\n    pass\n', 'tab = [[3, 9], [1, 2], [-7, 3]]\nprint(aggregated(tab, 1, 3))\nprint(tab)\nprint(aggregated([[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]], 0, 3))', '[[3, 9], [-6, 5]]\n[[3, 9], [1, 2], [-7, 3]]\n[[12, 15, 18], [10, 11, 12]]'),
    ],
  },
];

const digitSymbols = '0123456789ABCDEF';

function parseLab4Integer(text) {
  if (!/^[+-]?\d{1,6}$/.test(text)) throw Error('Enter a whole number with up to six digits.');
  return Number(text);
}

function lab4Base(text) {
  if (!/^(?:[2-9]|1[0-6])$/.test(text)) throw Error('Enter a base from 2 to 16.');
  return Number(text);
}

function commonDivisor(a, b) {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}

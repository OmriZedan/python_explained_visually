function labExercise(title, prompt, starter, check, expected, files) {
  return { title, prompt, starter, check, expected, files };
}

const lab3Subjects = [
  {
    id: 'sequences', title: 'Warm-up · Sequences and dictionaries', heading: 'Find the edge of a sequence.',
    concept: 'Indexes start at zero. Index -1 reads the last item of a non-empty sequence. Test for an empty sequence before indexing.',
    model: 'Look up the last item',
    trace: {
      fields: [['Sequence text', 'Python']],
      code: 'def last_or_none(seq):\n    if len(seq) == 0:\n        return None\n    return seq[-1]',
      run([seq]) {
        const chars = Array.from(seq);
        return {
          call: `last_or_none(${JSON.stringify(seq)})`,
          steps: [['Length', String(chars.length)], ['Choose a branch', chars.length ? 'Read index -1' : 'Return None']],
          output: chars.length ? chars.at(-1) : 'None',
        };
      },
    },
    exercises: [
      labExercise('First item', 'Return the first item of a non-empty sequence. The same function should work for a list and a string.',
        'def first(seq):\n    pass\n', 'print(first([5, 8]))\nprint(first("Python"))', '5\nP'),
      labExercise('Last item or None', 'Return the last item for a non-empty sequence and None if the sequence is empty.',
        'def last_or_none(seq):\n    pass\n', 'print(last_or_none([5, 8]))\nprint(last_or_none("Python"))\nprint(last_or_none([]))', '8\nn\nNone'),
      labExercise('Sum up to n', 'Use for and range to add the integers from 1 through n, inclusive.',
        'def sum_up_to(n):\n    pass\n', 'print(sum_up_to(1))\nprint(sum_up_to(5))', '1\n15'),
      labExercise('Sum dictionary values', 'Keep the handout’s function name sum_of_keys, and add the numeric values stored in the dictionary. Return 0 for an empty dictionary.',
        'def sum_of_keys(dic):\n    pass\n', 'print(sum_of_keys({"a": 4, "b": -2, "c": 5}))\nprint(sum_of_keys({}))', '7\n0'),
    ],
  },
  {
    id: 'ranges', title: '1 · Integer ranges', heading: 'Keep a running total.',
    concept: 'A range advances by its step. The lab includes the endpoint when the step lands on it, in either direction. Python’s range excludes its stop argument.',
    model: 'Walk the inclusive range',
    trace: {
      fields: [['Start', '3'], ['Stop', '13'], ['Step', '2']],
      code: 'def total(start, stop, step=1):\n    boundary = stop + 1 if step > 0 else stop - 1\n    result = 0\n    for number in range(start, boundary, step):\n        result += number\n    return result',
      run([startText, stopText, stepText]) {
        const inputs = [startText, stopText, stepText || '1'];
        if (inputs.some((value) => !/^[+-]?\d+$/.test(value) || Math.abs(Number(value)) > 1000)) {
          throw Error('Use whole numbers from -1000 to 1000. A blank step uses 1.');
        }
        const [start, stop, step] = inputs.map(Number);
        if (step === 0) throw Error('Step must be nonzero.');
        let result = 0;
        const steps = [];
        for (let n = start; step > 0 ? n <= stop : n >= stop; n += step) {
          steps.push(['Add the next number', `${result} + (${n}) = ${result + n}`]);
          result += n;
        }
        return {
          call: `total(${start}, ${stop}${stepText ? `, ${step}` : ''})`,
          steps: steps.length ? summarizeTrace(steps) : [['Check the range', 'No numbers in this direction']],
          output: String(result),
        };
      },
    },
    exercises: [
      labExercise('Add an inclusive range', 'Write total(start, stop, step=1). Support positive and negative steps, including stop if the sequence reaches it. Document the three handout examples and one that starts negative and ends positive.',
        'def total(start, stop, step=1):\n    pass\n', 'print(total(4, 6))\nprint(total(3, 13, 2))\nprint(total(-3, -5, -1))\nprint(total(-2, 2))', '15\n48\n-12\n0'),
    ],
  },
  {
    id: 'addition-table', title: '2 · Addition table', heading: 'Make a row for every offset.',
    concept: 'For each offset, visit each number in the input list. Keep one new list per offset, then collect those lists into a table.',
    model: 'Build the table row by row',
    trace: {
      fields: [['Numbers', '2, 5, -3, 7'], ['Offsets (blank uses 1, 2, 3)', '']],
      code: 'def addition_table(numbers, offsets=(1, 2, 3)):\n    table = []\n    for offset in offsets:\n        row = []\n        for number in numbers:\n            row.append(number + offset)\n        table.append(row)\n    return table',
      run([numbersText, offsetsText]) {
        const numbers = lab3List(numbersText);
        const offsets = offsetsText ? lab3List(offsetsText) : [1, 2, 3];
        const table = offsets.map((offset) => numbers.map((n) => n + offset));
        return {
          call: `addition_table(${listText(numbers)}${offsetsText ? `, ${listText(offsets)}` : ''})`,
          steps: offsets.map((offset, index) => [`Add ${offset} to each number`, listText(table[index])]),
          output: listText(table),
        };
      },
    },
    exercises: [
      labExercise('Build the three rows', 'Return three new rows. Add 1 to every number for the first row, 2 for the second, and 3 for the third. Document both examples.',
        'def addition_table(numbers):\n    pass\n', 'print(addition_table([2, 5, -3, 7]))\nprint(addition_table([1]))', '[[3, 6, -2, 8], [4, 7, -1, 9], [5, 8, 0, 10]]\n[[2], [3], [4]]'),
      labExercise('Accept custom offsets', 'Extend addition_table to accept a second sequence of offsets. Old calls should still work. Update the docstring with the custom-offset examples.',
        'def addition_table(numbers, offsets=(1, 2, 3)):\n    pass\n',
        'print(addition_table([1]))\nprint(addition_table([3], range(2, 5, 2)))\nprint(addition_table([5, 7], [-1, 1, 10]))',
        '[[2], [3], [4]]\n[[5], [7]]\n[[4, 6], [6, 8], [15, 17]]'),
    ],
  },
  {
    id: 'text-analysis', title: '3 · Text analysis', heading: 'Turn words into frequencies.',
    concept: 'Separate words at punctuation and whitespace, lowercase them, then divide each word’s count by the total number of words.',
    model: 'Follow text through the pipeline',
    trace: {
      fields: [['Sample text', 'No way out, no echo.']],
      code: 'from string import punctuation\n\ndef analyze_text(text):\n    for mark in punctuation:\n        text = text.replace(mark, " ")\n    words = text.lower().split()\n    counts = {}\n    for word in words:\n        counts[word] = counts.get(word, 0) + 1\n    return {word: count / len(words)\n            for word, count in counts.items()}',
      run([text]) {
        const words = text.replace(/[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/g, ' ').toLowerCase().split(/\s+/).filter(Boolean);
        const counts = new Map();
        for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
        const entries = [...counts];
        return {
          call: `analyze_text(${JSON.stringify(text)})`,
          steps: [
            ['Split and lowercase', words.join(' · ') || 'No words'],
            ...summarizeTrace(entries.map(([word, count]) => [word, `${count} / ${words.length} ≈ ${(count / words.length).toFixed(3)}`])),
          ],
          output: `{${entries.map(([word, count]) => `${pythonString(word)}: ${count === words.length ? '1.0' : count / words.length}`).join(', ')}}`,
        };
      },
    },
    exercises: [
      labExercise('3.1 Split into lowercase words', 'Implement lower_case_word_list(text). Split at spaces and punctuation, including repeated dashes.',
        'def lower_case_word_list(text):\n    pass\n', 'print(lower_case_word_list(\'He counted: "one, two, three." Then: Silence!\'))\nprint(lower_case_word_list("No way out---at least no obvious one."))',
        "['he', 'counted', 'one', 'two', 'three', 'then', 'silence']\n['no', 'way', 'out', 'at', 'least', 'no', 'obvious', 'one']"),
      labExercise('3.1 Find relative frequencies', 'Return a dictionary mapping each word to its count divided by the length of the input list. Return an empty dictionary when there are no words.',
        'def word_frequencies(words):\n    pass\n', 'result = word_frequencies(["she", "does", "she", "know", "she"])\nfor word in ("she", "does", "know"):\n    print(result[word])\nprint(word_frequencies([]))', '0.6\n0.2\n0.2\n{}'),
      labExercise('3.1 Read a text file', 'Implement read_textfile(path) and return the complete contents. Close the file after reading. The browser supplies foods.txt.',
        'def read_textfile(path):\n    pass\n', 'print(repr(read_textfile("foods.txt")))', "'beef\\npotato\\nbroccoli\\napple\\npotato\\napple\\ntofu\\ntomato\\n'",
        { 'foods.txt': 'beef\npotato\nbroccoli\napple\npotato\napple\ntofu\ntomato\n' }),
      labExercise('3.2 Compare two authors', 'Practice the four questions from text.py with a small sample corpus. For Author A, print the number of distinct words, the most frequent non-stop word and its frequency to three decimals, the count of words in every book, and three alphabetically ordered words found in every A book and no B book.',
        'books_a = [["the", "wood", "wood", "wind", "hill", "oak"],\n           ["wood", "wind", "hill", "oak", "stream"]]\nbooks_b = [["the", "sea", "foam"], ["sea", "boat"]]\nstop_words = {"the"}\n\n# Print the four answers here.\n', '', '6\nwood 0.273\n4\nhill oak wind'),
    ],
  },
  {
    id: 'csv-bonus', title: 'Bonus 4 · CSV data and dates', heading: 'Give each row a real date.',
    concept: 'The bonus combines numeric CSV columns and labels the resulting chart with dates. The practice uses supplied sample data.',
    model: 'Trace a date lookup',
    trace: {
      fields: [['ISO date', '2026-10-15']],
      code: 'from datetime import date\n\ndef make_date_label(value):\n    return date.fromisoformat(value).isoformat()',
      run([value]) {
        if (!/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) throw Error('Use YYYY-MM-DD, for example 2026-10-15.');
        const parsed = new Date(value + 'T00:00:00Z');
        if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) throw Error('Enter a valid calendar date.');
        const [year, month, day] = value.split('-');
        return {
          call: `make_date_label(${JSON.stringify(value)})`,
          steps: [['Read a line', value], ['Build a date object', `Year ${year}, month ${month}, day ${day}`], ['Label day 1', value]],
          output: value,
        };
      },
    },
    exercises: [
      labExercise('4.1 Convert numeric fields', 'For this sample, implement as_float(row) to convert each numeric field in a row from a string to a float.',
        'def as_float(row):\n    pass\n', 'print(as_float(["2", "3.5", "0"]))', '[2.0, 3.5, 0.0]'),
      labExercise('4.1 Scale a row', 'Multiply each number in the row by the factor and return a new list.',
        'def scaled_row(row, factor):\n    pass\n', 'print(scaled_row([2, 4], 3))\nprint(scaled_row([4, 8], 0.5))', '[6, 12]\n[2.0, 4.0]'),
      labExercise('4.1 Extract a column', 'Return the entry at the given zero-based index from each row.',
        'def column(rows, index):\n    pass\n', 'print(column([[2, 4], [3, 9], [5, 10]], 1))', '[4, 9, 10]'),
      labExercise('4.1 Add rows by column', 'Return one list whose entries are the sums of the corresponding columns in the equally sized rows.',
        'def sum_of_rows(rows):\n    pass\n', 'print(sum_of_rows([[2, 4], [3, 9], [5, 10]]))', '[10, 23]'),
      labExercise('4.2 Read dates and label the x-axis', 'Use date.fromisoformat to return a dictionary keyed by day IDs as strings, starting at "1". The browser supplies dates.txt and checks how x_data is mapped. Save the chart with Matplotlib in the local lab script.',
        'from datetime import date\n\ndef read_dates(path):\n    pass\n', 'dates = read_dates("dates.txt")\nx_data = ["1", "3", "4"]\nprint([dates[day].isoformat() for day in x_data])', "['2026-10-15', '2026-10-18', '2026-10-20']",
        { 'dates.txt': '2026-10-15\n2026-10-16\n2026-10-18\n2026-10-20\n' }),
    ],
  },
];

function listText(items) {
  return `[${items.map((item) => Array.isArray(item) ? listText(item) : item).join(', ')}]`;
}

function lab3List(text) {
  if (!text) return [];
  const tokens = text.split(',').map((token) => token.trim());
  if (tokens.length > 12 || tokens.some((token) => !/^[+-]?\d{1,6}$/.test(token))) {
    throw Error('Enter up to 12 comma-separated whole numbers with at most six digits each.');
  }
  return tokens.map(Number);
}

function pythonString(value) {
  return "'" + value.replaceAll('\\', '\\\\').replaceAll("'", "\\'") + "'";
}

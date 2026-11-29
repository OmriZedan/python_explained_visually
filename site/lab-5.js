const lab5Subjects = [
  {
    id: 'warm-up', title: 'Warm-up · Minimums and keys', heading: 'Keep the index of the minimum.',
    concept: 'Starting at a chosen index, compare each value with the smallest one seen so far. A strict comparison keeps the first index in a tie.',
    model: 'Track the best index',
    trace: {
      fields: [['Sequence', '3, 10, -1, 5, 2, 20'], ['Start index', '0']],
      code: 'def argmin(seq, start=0):\n    best = start\n    for i in range(start + 1, len(seq)):\n        if seq[i] < seq[best]:\n            best = i\n    return best',
      run([text, startText]) {
        const seq = parseIntegerList(text);
        const start = Number(startText);
        if (!/^\d+$/.test(startText) || start >= seq.length) throw Error('Choose an index within the sequence, starting at zero.');
        let best = start;
        const steps = seq.slice(start).map((value, offset) => {
          const index = start + offset;
          if (value < seq[best]) best = index;
          return [`Visit index ${index}`, `Value ${value}; best index ${best}`];
        });
        return { call: `argmin(${listText(seq)}, ${start})`, steps: summarizeTrace(steps), output: String(best) };
      },
    },
    exercises: [
      functionExercise('Minimum index from a starting point', 'Return the first minimum index at or after start.', 'argmin(seq, start=0)', ['argmin((3, 10, -1, 5, 2, 20))', 'argmin((3, 10, -1, 5, 2, 20), 3)', 'argmin([4, 2, 2])'], '2\n4\n1'),
      functionExercise('Find the largest k elements', 'Return the k largest elements in ascending order. Assume 1 <= k <= len(coll).', 'top_k(coll, k)', ['top_k({12, 7, 2, 4, 20}, 3)'], '[7, 12, 20]'),
      functionExercise('Measure string lengths', 'Return a list of the lengths of the input strings. Try map with len.', 'lengths(seq)', ['lengths(["I", "like", "Python"])', 'lengths([])'], '[1, 4, 6]\n[]'),
      functionExercise('Order keys by values', 'Return dictionary keys sorted by their associated values. Try the key argument of sorted.', 'keys_sorted_by_values(dic)', ['keys_sorted_by_values({"a": 3, "b": 1, "c": 2})'], "['b', 'c', 'a']"),
    ],
  },
  {
    id: 'sorting', title: '1 · Solve problems by sorting', heading: 'Find the lower middle.',
    concept: 'The handout defines the median as the lower of the two middle items for an even-length sequence. Sort a copy to preserve the input.',
    model: 'Find the median index',
    trace: {
      fields: [['Numbers', '-10, -20, 50, 1000']],
      code: 'def median(seq):\n    ordered = sorted(seq)\n    return ordered[(len(ordered) - 1) // 2]',
      run([text]) {
        const seq = parseIntegerList(text);
        if (!seq.length) throw Error('Enter at least one number.');
        const ordered = [...seq].sort((a, b) => a - b);
        const index = Math.floor((seq.length - 1) / 2);
        return { call: `median(${listText(seq)})`, steps: [['Sort a copy', listText(ordered)], ['Choose the lower middle', `Index ${index}`]], output: String(ordered[index]) };
      },
    },
    exercises: [
      labExercise('Drop the two lowest grades', 'Average all grades except the two lowest. Keep the input unchanged. The examples divide evenly.',
        'def lab_grade(grades):\n    pass\n',
        'grades = [100, 100, 0, 75, 75, 50, 45, 100, 90, 75, 100, 75]\nprint(lab_grade(grades) == 84)\nprint(grades == [100, 100, 0, 75, 75, 50, 45, 100, 90, 75, 100, 75])', 'True\nTrue'),
      functionExercise('Find the lower median', 'Return the smallest value with at least half of the input values less than or equal to it. Leave the input unchanged.', 'median(seq)', ['median([3, 10, 4])', 'median([-10, -20, 50, 1000])', 'median([-1, 1])', 'median([1])'], '4\n-10\n-1\n1'),
      functionExercise('Compare permutations', 'Return whether the two sequences contain the same items with the same multiplicities. Keep both inputs unchanged.', 'is_permutation(seq1, seq2)', ['is_permutation([1, 2, 3], [3, 2, 1])', 'is_permutation("abc", "cab")', 'is_permutation("aabc", "ccab")', 'is_permutation(range(100), range(99, -1, -1))'], 'True\nTrue\nFalse\nTrue'),
    ],
  },
  {
    id: 'specifications', title: '2 · Functions from specifications', heading: 'Follow the given index order.',
    concept: 'An ordering lists original indexes in the order they should be visited. Compare neighboring values in that visit order.',
    model: 'Check neighboring values',
    trace: {
      fields: [['Values', '10, 1, 5'], ['Order (optional)', '1, 2, 0']],
      code: 'def is_sorted(seq, order=None):\n    if order is None:\n        order = range(len(seq))\n    for i in range(1, len(order)):\n        if seq[order[i - 1]] > seq[order[i]]:\n            return False\n    return True',
      run([text, indices]) {
        const seq = parseIntegerList(text);
        const order = indices ? parseIntegerList(indices) : seq.map((_, i) => i);
        if (order.length !== seq.length || new Set(order).size !== seq.length || order.some((i) => i < 0 || i >= seq.length)) throw Error('Order must contain each index from zero to length minus one exactly once.');
        const visited = order.map((i) => seq[i]);
        const steps = [['Visit by index', listText(visited)]];
        let sorted = true;
        for (let i = 1; i < visited.length; i++) {
          sorted = visited[i - 1] <= visited[i];
          steps.push(['Compare neighbors', `${visited[i - 1]} ≤ ${visited[i]} → ${sorted ? 'True' : 'False'}`]);
          if (!sorted) break;
        }
        return { call: `is_sorted(${listText(seq)}${indices ? ', ' + listText(order) : ''})`, steps: summarizeTrace(steps), output: sorted ? 'True' : 'False' };
      },
    },
    exercises: [
      functionExercise('Detect duplicates', 'Document the input and output, then return whether any item appears more than once.', 'contains_duplicates(seq)', ['contains_duplicates("abc")', 'contains_duplicates("aa")', 'contains_duplicates([1, 1])', 'contains_duplicates("")'], 'False\nTrue\nTrue\nFalse'),
      functionExercise('Validate an ordering', 'Document the input and output. Check whether the non-empty list contains each index from 0 through len(lst) - 1 exactly once.', 'is_ordering(lst)', ['is_ordering([0, 2, 1])', 'is_ordering([0, 2, 1, 4])', 'is_ordering([3, 2, 0, 1])', 'is_ordering([3, 2, 0, 1, 1])'], 'True\nFalse\nTrue\nFalse'),
      functionExercise('Check sortedness by index', 'Document the input and output. Check that values never decrease when visited in order, or in original order when order is None.', 'is_sorted(seq, order=None)', ['is_sorted([1, 2, 10])', 'is_sorted([10, 1, 5])', 'is_sorted([10, 1, 5], [1, 2, 0])'], 'True\nFalse\nTrue'),
    ],
  },
  {
    id: 'sort-keys', title: '3 · Sort keys', heading: 'Compare rows by a computed key.',
    concept: 'A key function supplies the value used for comparison. The result still contains the original rows.',
    model: 'Attach sums to the rows',
    trace: {
      fields: [['Rows (semicolon separated)', '1,11;5,1;2,8']],
      code: 'def sorted_by_sum(table):\n    return sorted(table, key=sum)',
      run([text]) {
        const rows = text ? text.split(';').map(parseIntegerList) : [];
        const pairs = rows.map((row) => ({ row, sum: row.reduce((a, b) => a + b, 0) }));
        const result = [...pairs].sort((a, b) => a.sum - b.sum);
        return { call: `sorted_by_sum(${listText(rows)})`, steps: [...summarizeTrace(pairs.map(({ row, sum }) => ['Compute a key', `${listText(row)} → ${sum}`])), ['Sort by key', listText(result.map((item) => item.sum))]], output: listText(result.map((item) => item.row)) };
      },
    },
    exercises: [
      functionExercise('3.1 Sort rows by sum', 'Return a new table ordered by row sum. Use the key parameter.', 'sorted_by_sum(table)', ['sorted_by_sum([[1, 11], [5, 1], [2, 8]])'], '[[5, 1], [2, 8], [1, 11]]'),
      functionExercise('3.1 Find the longest word', 'Split the string into words and use max with a length key.', 'longest_word(string)', ['longest_word("In the morning he liked to drink coffee")'], 'morning'),
      functionExercise('3.1 Count distinct letters', 'Return a word with the largest number of distinct letters. Use max with a key.', 'most_distinct_letters(word_list)', ['most_distinct_letters(["morning", "afternoon", "evening", "night"])', 'most_distinct_letters(["seeview", "waiter"])'], 'afternoon\nwaiter'),
      functionExercise('3.1 Sort by a column', 'Return a new table ordered by the value in the given zero-based column.', 'sorted_by_column(table, col)', ['sorted_by_column([("a", 75), ("b", 45), ("c", 80)], 1)', 'sorted_by_column([("b", 45), ("a", 75), ("c", 80)], 0)'], "[('b', 45), ('a', 75), ('c', 80)]\n[('a', 75), ('b', 45), ('c', 80)]"),
      labExercise('Bonus 3.2 Sort in place with a key', 'Adapt selection sort or insertion sort. Keep key optional, sort the input list in place, and return None.',
        'def sort(lst, key=None):\n    pass\n', 'items = [[1, 3], [5, 1], [1, 4]]\nprint(sort(items))\nprint(items)\nsort(items, key=lambda row: row[-1])\nprint(items)\nwords = ["abcd", "z", "bd", "fgh"]\nsort(words, len)\nprint(words)', "None\n[[1, 3], [1, 4], [5, 1]]\n[[5, 1], [1, 3], [1, 4]]\n['z', 'bd', 'fgh', 'abcd']"),
    ],
  },
  {
    id: 'argsort', title: 'Bonus 4 · Argsort', heading: 'Sort indexes instead of values.',
    concept: 'Attach each value to its original index. Sorting those indexes by their values produces an order you can apply to a parallel list.',
    model: 'Follow each value back to its index',
    trace: {
      fields: [['Values', '30, 2, 4, -1, 10']],
      code: 'def argsort(lst):\n    return sorted(range(len(lst)), key=lambda index: lst[index])',
      run([text]) {
        const seq = parseIntegerList(text);
        const order = seq.map((_, i) => i).sort((a, b) => seq[a] - seq[b]);
        return { call: `argsort(${listText(seq)})`, steps: [...summarizeTrace(order.map((i) => [`Next value: ${seq[i]}`, `Original index ${i}`])), ['Read in sorted order', listText(order.map((i) => seq[i]))]], output: listText(order) };
      },
    },
    exercises: [
      functionExercise('4.1 Find the sorted indexes', 'Return indexes that visit the values in nondecreasing order. Preserve the input. Add an input and output specification.', 'argsort(lst)', ['argsort([30, 2, 4, -1, 10])', 'argsort([-1, -2, -3, -4])'], '[3, 1, 2, 4, 0]\n[3, 2, 1, 0]'),
      functionExercise('4.2 Apply an index order', 'Return a new list by visiting the given indexes in order. Try applying an order computed from grades to a separate list of names.', 'reordered(lst, order)', ['reordered([4, 2, 3], [1, 2, 0])', 'reordered(["smith", "taylor", "singer", "miller"], [1, 0, 2, 3])'], "[2, 3, 4]\n['taylor', 'smith', 'singer', 'miller']"),
    ],
  },
];

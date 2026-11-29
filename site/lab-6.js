const lab6Subjects = [
  {
    id: 'warm-up', title: 'Warm-up · Inputs for timing', heading: 'Insert one item into a sorted prefix.',
    concept: 'Save the next item, shift larger neighbors to the right, then put the saved item in the gap. Later positions stay as they were.',
    model: 'Track the open slot',
    trace: {
      fields: [['List', '2, 5, 8, 4, 1'], ['Index k', '3']],
      code: 'def insert(lst, k):\n    item = lst[k]\n    i = k\n    while i > 0 and lst[i - 1] > item:\n        lst[i] = lst[i - 1]\n        i -= 1\n    lst[i] = item\n\ndef inserted(lst, k):\n    insert(lst, k)\n    return lst',
      run([text, index]) {
        const values = parseIntegerList(text);
        const k = Number(index);
        if (!/^\d+$/.test(index) || k >= values.length) throw Error('Enter a valid zero-based index.');
        if (values.slice(0, k).some((value, i) => i > 0 && value < values[i - 1])) throw Error('The items before index k must already be sorted.');
        const call = `inserted(${listText(values)}, ${k})`;
        const item = values[k];
        let i = k;
        const steps = [['Save the item', String(item)]];
        while (i > 0 && values[i - 1] > item) {
          values[i] = values[i - 1];
          steps.push([`Shift ${values[i]} right`, `Open slot at index ${--i}`]);
        }
        values[i] = item;
        steps.push([`Place ${item}`, `Index ${i}`]);
        return { call, steps: summarizeTrace(steps), output: listText(values) };
      },
    },
    exercises: [
      functionExercise('Sum below n', 'Sum 0 through n - 1. For zero, return zero.', 'sum_up_to(n)', ['sum_up_to(5)', 'sum_up_to(0)'], '10\n0'),
      functionExercise('Read binary digits from the right', 'Return digits from least significant to most significant. Return an empty list for zero.', 'integer_digits(n)', ['integer_digits(6)', 'integer_digits(0)', 'integer_digits(9)'], '[0, 1, 1]\n[]\n[1, 0, 0, 1]'),
      labExercise('Insert into a sorted prefix', 'Move lst[k] into the correct place in the sorted prefix, in place. Preserve later elements.',
        'def insert(lst, k):\n    pass\n', 'items = [2, 5, 8, 4, 1]\ninsert(items, 3)\nprint(items)', '[2, 4, 5, 8, 1]'),
    ],
  },
  {
    id: 'outliers', title: '1 · Filter outliers', heading: 'Measure distance from the mean.',
    concept: 'Population variance averages the squared distances from the mean. Keep observations within two standard deviations, including those exactly at the boundary.',
    model: 'Keep or drop each observation',
    trace: {
      fields: [['Measurements', '0,0,0,0,0,0,0,0,10,-10']],
      code: 'def without_outliers(nums):\n    mean = sum(nums) / len(nums)\n    variance = sum((x - mean) ** 2 for x in nums) / len(nums)\n    cutoff = 2 * variance ** 0.5\n    return [x for x in nums if abs(x - mean) <= cutoff]',
      run([text]) {
        const nums = parseIntegerList(text);
        if (!nums.length) throw Error('Enter at least one measurement.');
        const average = nums.reduce((sum, x) => sum + x, 0) / nums.length;
        const variance = nums.reduce((sum, x) => sum + (x - average) ** 2, 0) / nums.length;
        const cutoff = 2 * Math.sqrt(variance);
        const kept = nums.filter((x) => Math.abs(x - average) <= cutoff);
        const decisions = nums.map((x, i) => [`Observation ${i + 1}`, `${x} → ${Math.abs(x - average) <= cutoff ? 'keep' : 'drop'}`]);
        return {
          call: `without_outliers(${listText(nums)})`,
          steps: [['Mean', average.toFixed(3)], ['Population variance', variance.toFixed(3)], ['Distance cutoff', `2 × σ ≈ ${cutoff.toFixed(3)}`], ...summarizeTrace(decisions)],
          output: listText(kept),
        };
      },
    },
    exercises: [
      functionExercise('Calculate the mean', 'Return the arithmetic mean of a non-empty collection.', 'mean(nums)', ['mean([1, 2, 3])', 'mean({-1, 11})'], '2.0\n5.0'),
      functionExercise('Calculate population variance', 'Average the squared distances from the mean. You can reuse your mean function.', 'variance(nums)', ['variance([-1, 1])', 'variance([0] * 8 + [10, -10])', 'abs(variance({0, 1, 2}) - 2/3) < 1e-12'], '1.0\n20.0\nTrue'),
      functionExercise('Remove outliers', 'Keep every value whose distance from the mean is at most two population standard deviations. Preserve input order.', 'without_outliers(nums)', ['without_outliers([0] * 8 + [10, -10])', 'without_outliers([0] * 8 + [10, -10, 100, -100])', 'without_outliers([0] * 4 + [10])'], '[0, 0, 0, 0, 0, 0, 0, 0]\n[0, 0, 0, 0, 0, 0, 0, 0, 10, -10]\n[0, 0, 0, 0, 10]'),
      functionExercise('Average the retained values', 'Filter once using the original collection’s mean and variance, then average the retained values. Bring in your earlier helpers if useful.', 'mean_without_outliers(nums)', ['mean_without_outliers([0] * 8 + [10, -10])', 'mean_without_outliers([1] * 7 + [9])'], '0.0\n1.0'),
    ],
  },
  {
    id: 'timing', title: '2 · Measure runtime', heading: 'Time the work on a fresh input.',
    concept: 'Run warm-ups before recording. Generate a new input before each call so an in-place sort never benefits from a previous run. This example uses a sample clock so the timing steps are repeatable.',
    model: 'Separate warm-up, setup, and measurement',
    trace: {
      fields: [['Repetitions', '3'], ['Warm-up calls', '2'], ['Sample duration in ns', '1800']],
      code: 'def sample_timings(reps, warm_up, duration_ns):\n    readings = []\n    for run in range(warm_up + reps):\n        # Real measurements generate input here.\n        start = run * duration_ns\n        end = start + duration_ns\n        if run >= warm_up:\n            readings.append(round((end - start) / 1_000_000, 9))\n    return readings',
      run([repsText, warmText, durationText]) {
        const reps = traceInteger(repsText, 8);
        const warmUp = lab6Size(warmText, 8);
        const duration = traceInteger(durationText, 1000000);
        const ms = duration / 1000000;
        const steps = Array.from({ length: warmUp + reps }, (_, i) => i < warmUp
          ? [`Warm-up ${i + 1}`, 'Generate input, call function, discard']
          : [`Measure repetition ${i - warmUp + 1}`, `${(i + 1) * duration} − ${i * duration} ns → ${ms} ms`]);
        return { call: `sample_timings(${reps}, ${warmUp}, ${duration})`, steps: summarizeTrace(steps), output: `[${Array(reps).fill(pythonFloat(ms)).join(', ')}]` };
      },
    },
    exercises: [
      timingExercise('Time integer_digits', 'Call integer_digits(n) exactly reps times. Measure each call with monotonic_ns and convert nanoseconds to milliseconds.',
        'time_integer_digits(n, reps=20)', 'time_integer_digits(6, reps=3)', 'integer_digits = record',
        '[1.0, 2.0, 3.0]\n[6, 6, 6]'),
      timingExercise('Add warm-up calls', 'Call func(inp) warm_up times before timing. Return only the following reps durations. The exercise supplies a repeatable clock.',
        'time_function_with_warmup(func, inp, reps=20, warm_up=10)', 'time_function_with_warmup(record, 6, reps=3, warm_up=2)', '',
        '[1.0, 2.0, 3.0]\n[6, 6, 6, 6, 6]'),
      timingExercise('Generate a fresh input each time', 'Call input_generator() before each warm-up or measured call. Time func only. The check generator produces a different number on each call.',
        'time_function(func, input_generator, reps=20, warm_up=10)', 'time_function(record, generator, reps=3, warm_up=2)',
        'generated = iter(range(5))\ndef generator():\n    return next(generated)', '[1.0, 2.0, 3.0]\n[0, 1, 2, 3, 4]'),
    ],
  },
  {
    id: 'input-sizes', title: '3 · Compare input sizes', heading: 'Build an input generator for each size.',
    concept: 'A factory remembers a size. Each call to the returned function creates a new list of that size, so timing across different sizes can start from the same conditions.',
    model: 'Create a fresh list from a saved size',
    trace: {
      fields: [['Size n', '4']],
      code: 'def inversely_sorted_list_generator_factory(n):\n    def generate():\n        return list(range(n - 1, -1, -1))\n    return generate',
      run([text]) {
        const n = lab6Size(text, 30);
        const values = Array.from({ length: n }, (_, i) => n - 1 - i);
        return {
          call: `inversely_sorted_list_generator_factory(${n})()`,
          steps: [['Factory receives n', String(n)], ['Return a function', 'The generator remembers n'], ['Call the generator', listText(values)]],
          output: listText(values),
        };
      },
    },
    exercises: [
      functionExercise('Create a constant-input factory', 'Return a zero-argument function that returns n whenever it is called.', 'identity_factory(n)', ['identity_factory(5)()', '[identity_factory(10)() for _ in range(3)]'], '5\n[10, 10, 10]'),
      labExercise('Create a reversed-list factory', 'Return a zero-argument function that creates a new descending list from n - 1 through 0 on each call.',
        'def inversely_sorted_list_generator_factory(n):\n    pass\n', 'generate = inversely_sorted_list_generator_factory(4)\nfirst = generate()\nfirst.sort()\nprint(generate())\nprint(inversely_sorted_list_generator_factory(0)())', '[3, 2, 1, 0]\n[]'),
      labExercise('Measure across input sizes', 'Keep the handout’s spelling time_accross_input_sizes. For each size, build a generator and pass it to time_function with reps and warm_up. Return one list of measurements per size. The starter supplies a deterministic timing stand-in.',
        'def identity_factory(n):\n    return lambda: n\n\ndef time_function(func, input_generator, reps=20, warm_up=10):\n    return [func(input_generator()), reps, warm_up]\n\ndef time_accross_input_sizes(func, ns, input_generator_factory=identity_factory, reps=20, warm_up=10):\n    pass\n',
        'print(time_accross_input_sizes(lambda n: n * 2, [3, 5], reps=4, warm_up=2))\nprint(time_accross_input_sizes(len, [0, 2], lambda n: lambda: list(range(n)), reps=1, warm_up=0))',
        '[[6, 4, 2], [10, 4, 2]]\n[[0, 1, 0], [2, 1, 0]]'),
    ],
  },
  {
    id: 'growth', title: '3 · Compare growth rates', heading: 'Double the size and compare the work.',
    concept: 'For the lab plots, compare how the curves grow as n increases. Counts explain the shape: selection sort checks every remaining pair, while insertion sort shifts nothing on sorted input and shifts every earlier item on reversed input. Counts and elapsed time have different units.',
    model: 'Compare operation counts at n and 2n',
    trace: {
      fields: [['Size n', '100']],
      code: 'def sort_work(n):\n    pairs = n * (n - 1) // 2\n    return [n - 1, pairs, pairs]\n\n# Sorted insertion comparisons, reversed insertion\n# shifts, and selection comparisons, respectively.',
      run([text]) {
        const n = traceInteger(text, 100000);
        const pairs = (size) => size * (size - 1) / 2;
        return {
          call: `sort_work(${n})`,
          steps: [
            ['Sorted insertion · comparisons', `${n - 1} at n, ${2 * n - 1} at 2n`],
            ['Reversed insertion · shifts', `${pairs(n)} at n, ${pairs(2 * n)} at 2n`],
            ['Selection · comparisons', `${pairs(n)} at n, ${pairs(2 * n)} at 2n`],
          ],
          output: listText([n - 1, pairs(n), pairs(n)]),
        };
      },
    },
    exercises: [
      functionExercise('Count work on reversed input', 'Return the number of shifts insertion sort makes on a reversed list of n distinct elements. Then use the lab plots to discuss why selection sort and reversed insertion sort can grow at the same rate while taking different amounts of time.', 'reverse_shifts(n)', ['reverse_shifts(0)', 'reverse_shifts(5)', 'reverse_shifts(10)'], '0\n10\n45'),
    ],
  },
  {
    id: 'efficiency', title: 'Bonus 4 · Improve efficiency', heading: 'Carry the running sum forward.',
    concept: 'Summing each prefix from scratch revisits earlier items. A running total carries the previous work forward and adds each new item once.',
    model: 'Build the prefix sums',
    trace: {
      fields: [['Values', '3, -2, 5, 4']],
      code: 'def cumulative_sums_efficient(lst):\n    total = 0\n    result = []\n    for value in lst:\n        total += value\n        result.append(total)\n    return result',
      run([text]) {
        const nums = parseIntegerList(text);
        const result = [];
        let sum = 0;
        const steps = nums.map((n) => {
          const previous = sum;
          sum += n;
          result.push(sum);
          return ['Extend the prefix', `${previous} + (${n}) = ${sum}`];
        });
        steps.push(['Compare element visits', `Repeated prefixes: ${nums.length * (nums.length + 1) / 2}; running total: ${nums.length}`]);
        return { call: `cumulative_sums_efficient(${listText(nums)})`, steps: summarizeTrace(steps), output: listText(result) };
      },
    },
    exercises: [
      functionExercise('Reuse the running total', 'Return one sum per non-empty prefix in linear time. Add a complexity comment.', 'cumulative_sums_efficient(lst)', ['cumulative_sums_efficient([3, -2, 5, 4])', 'cumulative_sums_efficient([])'], '[3, 1, 6, 10]\n[]'),
      labExercise('Reverse without front insertion', 'Return a reversed copy in linear time. Preserve the input and add a complexity comment.',
        'def inverted_efficient(lst):\n    pass\n', 'items = [2, 5, 8]\nprint(inverted_efficient(items))\nprint(items)\nprint(inverted_efficient([]))', '[8, 5, 2]\n[2, 5, 8]\n[]'),
    ],
  },
];

function lab6Size(text, max) {
  if (!/^\d+$/.test(text) || Number(text) > max) throw Error(`Enter a whole number from 0 to ${max}.`);
  return Number(text);
}

function pythonFloat(value) {
  if (Number.isInteger(value)) return value + '.0';
  if (value < 0.0001) return value.toExponential().replace(/e-(\d)$/, 'e-0$1');
  return String(value);
}

function timingExercise(title, prompt, signature, expression, setup, expected) {
  return labExercise(title, prompt, `from time import monotonic_ns\n\ndef ${signature}:\n    pass\n`,
    `ticks = iter([0, 1000000, 10000000, 12000000, 20000000, 23000000])
monotonic_ns = lambda: next(ticks)
calls = []
def record(value):
    calls.append(value)
${setup}
print(${expression})
print(calls)`, expected);
}

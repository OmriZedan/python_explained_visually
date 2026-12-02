function lab7Exercise(title, prompt, hebrew, starter, check, expected, code, annotations) {
  const lines = code.split('\n');
  return {
    ...labExercise(title, prompt, starter, check, expected),
    hebrew,
    solution: { code, notes: annotations.map(([source, en, he]) =>
      [lines.findIndex((line) => line.trim() === source) + 1, en, he]) },
  };
}

const lab7BinarySearch = `def binary_search(x, seq, a=0, b=None):
    if b is None:
        b = len(seq) - 1
    while a <= b:
        c = (a + b) // 2
        if seq[c] == x:
            return c
        if seq[c] > x:
            b = c - 1
        else:
            a = c + 1
    return None`;

const lab7Power = `def power_advanced(x, n):
    """Use O(log(n + 1)) multiplications for a nonnegative exponent."""
    result = 1.0
    while n > 0:
        if n % 2 == 1:
            result *= x
            n -= 1
        else:
            x *= x
            n //= 2
    return result`;

const lab7Factorisation = `def smallest_prime_factor(n):
    """Return the smallest prime factor of n > 1.

    >>> smallest_prime_factor(21)
    3
    >>> smallest_prime_factor(17)
    17
    """
    divisor = 2
    while divisor * divisor <= n:
        if n % divisor == 0:
            return divisor
        divisor += 1
    return n


def prime_factorisation(n):
    """factors(1) = []; factors(n) = [p] + factors(n // p)."""
    factors = []
    while n > 1:
        p = smallest_prime_factor(n)
        factors.append(p)
        n //= p
    return factors`;

const lab7Root = `def root(f, a, b, eps=1e-9):
    while True:
        middle = a + (b - a) / 2
        value = f(middle)
        if value == 0 or (b - a) / 2 <= eps or middle in (a, b):
            return middle
        if value < 0:
            a = middle
        else:
            b = middle`;

const lab7TwoSumSorted = `def two_sum_sorted(seq, x):
    """Search each suffix in O(n log n) time and O(1) extra space."""
    for i in range(len(seq) - 1):           # O(n) iterations
        lo, hi = i + 1, len(seq) - 1        # O(1) per i
        while lo <= hi:                     # O(log n) iterations per i
            j = (lo + hi) // 2              # O(1) per probe
            pair_sum = seq[i] + seq[j]      # O(1) per probe
            if pair_sum == x:               # O(1)
                return i, j                 # O(1), once
            if pair_sum < x:                # O(1)
                lo = j + 1                 # O(1)
            else:
                hi = j - 1                 # O(1)
    return None                             # O(1)`;

function lab7Number(text, label, limit) {
  const value = Number(text);
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text) ||
      !Number.isFinite(value) || Math.abs(value) > limit) {
    throw Error(`Enter a number for ${label} between ${-limit} and ${limit}.`);
  }
  return value;
}

const lab7Subjects = [
  {
    id: 'warm-up', title: 'Warm-up · Bounds and search', heading: 'Cut the search range in half.',
    concept: 'Check the middle of a sorted sequence. Its value tells you which half can still contain the target. The bounds are inclusive.',
    hebrew: 'בדקו את האיבר האמצעי ברצף ממוין. הערך שלו קובע באיזה חצי ערך היעד עדיין יכול להימצא. שני גבולות החיפוש כלולים.',
    model: 'Watch the search bounds',
    trace: {
      fields: [['Sorted sequence', '2,4,7,9,12,15,18'], ['Target', '12']],
      code: lab7BinarySearch,
      run([text, targetText]) {
        const seq = parseIntegerList(text);
        const x = lab7Number(targetText, 'the target', 1000000);
        if (seq.some((value, i) => i > 0 && value < seq[i - 1])) throw Error('Enter the values in nondecreasing order.');
        let a = 0;
        let b = seq.length - 1;
        let result = 'None';
        const steps = [];
        while (a <= b) {
          const c = Math.floor((a + b) / 2);
          const direction = seq[c] === x ? 'found it' : seq[c] > x ? 'search left' : 'search right';
          steps.push([`Bounds ${a} to ${b}`, `seq[${c}] = ${seq[c]} → ${direction}`]);
          if (seq[c] === x) {
            result = String(c);
            break;
          }
          if (seq[c] > x) b = c - 1;
          else a = c + 1;
        }
        return { call: `binary_search(${x}, ${listText(seq)})`, steps, output: result };
      },
    },
    exercises: [
      lab7Exercise('Check the midpoint tolerance', 'Return whether every point in [a, b] is within eps of the midpoint. Use the default tolerance 1e-9.',
        'החזירו האם כל נקודה בקטע `[a, b]` נמצאת במרחק של לכל היותר `eps` מנקודת האמצע. השתמשו בברירת המחדל `1e-9`.',
        'def mid_is_close(a, b, eps=1e-9):\n    pass\n',
        'print(mid_is_close(1.0, 1.0 + 2e-9))\nprint(mid_is_close(1.0, 1.0 + 3e-9))\nprint(mid_is_close(0.0, 0.1, 0.051))\nprint(mid_is_close(4.0, 4.0, 0))',
        'True\nFalse\nTrue\nTrue',
        'def mid_is_close(a, b, eps=1e-9):\n    return (b - a) / 2 <= eps',
        [['return (b - a) / 2 <= eps', 'Both endpoints are half the interval width from the midpoint. Every interior point is closer.', 'שני קצות הקטע נמצאים במרחק של חצי מרוחב הקטע מנקודת האמצע. כל נקודה פנימית קרובה יותר.']]),
      lab7Exercise('Look for a divisor', 'Return True if any integer from a through b divides n with no remainder.',
        'החזירו `True` אם לפחות מספר שלם אחד מ־`a` עד `b`, כולל, מחלק את `n` ללא שארית.',
        'def has_divisor(n, a, b):\n    pass\n',
        'print(has_divisor(15, 2, 4))\nprint(has_divisor(15, 6, 14))\nprint(has_divisor(21, 5, 7))',
        'True\nFalse\nTrue',
        'def has_divisor(n, a, b):\n    for divisor in range(a, b + 1):\n        if n % divisor == 0:\n            return True\n    return False',
        [['for divisor in range(a, b + 1):', 'range excludes its stop, so use b + 1 to test b too.', 'הטווח `range` לא כולל את גבול העצירה. משתמשים ב־`b + 1` כדי לבדוק גם את `b`.']]),
      lab7Exercise('Complete binary search', 'Fill in the middle index and the two bound updates. Return a matching index inside the inclusive bounds or None.',
        'השלימו את האינדקס האמצעי ואת שני עדכוני הגבולות. החזירו אינדקס מתאים בתוך הטווח הכולל את קצותיו, או `None`.',
        lab7BinarySearch.replace('(a + b) // 2', '____').replace('c - 1', '____').replace('c + 1', '____') + '\n',
        'print(binary_search(12, [2, 5, 8, 12, 15]))\nprint(binary_search(8, [2, 5, 8, 12, 15], 3))\nprint(binary_search(5, [2, 5, 8], 1, 1))\nprint(binary_search(2, []))',
        '3\nNone\n1\nNone', lab7BinarySearch,
        [['c = (a + b) // 2', 'Floor division gives an integer index inside the current bounds.', 'חלוקה שלמה נותנת אינדקס שלם בתוך גבולות החיפוש הנוכחיים.'],
         ['b = c - 1', 'The middle value is already too large, so exclude its index and everything to its right.', 'הערך האמצעי כבר גדול מדי, ולכן מוציאים את האינדקס שלו ואת כל מה שמימינו.']]),
    ],
  },
  {
    id: 'reductions', title: '1 · Decrease and conquer', heading: 'Reach a smaller case in fewer steps.',
    concept: 'The basic power algorithm reduces the exponent by one each time. The advanced version can halve an even exponent by squaring the base.',
    hebrew: 'האלגוריתם הבסיסי להעלאה בחזקה מקטין את המעריך באחת בכל צעד. האלגוריתם המתקדם יכול לחצות מעריך זוגי באמצעות העלאת הבסיס בריבוע.',
    model: 'Compare repeated multiplication and halving',
    trace: {
      fields: [['Base', '2'], ['Nonnegative exponent', '13']],
      code: lab7Power,
      format: '.8e',
      run([baseText, exponentText]) {
        let x = lab7Number(baseText, 'the base', 10);
        let n = Number(exponentText);
        if (!/^\d+$/.test(exponentText) || n > 100) throw Error('Enter a whole exponent from 0 to 100.');
        const call = `power_advanced(${x}, ${n})`;
        const basic = n;
        let result = 1;
        const steps = [];
        while (n > 0) {
          if (n % 2 === 1) {
            result *= x;
            steps.push([`Odd exponent ${n}`, `Multiply the result by the base; n becomes ${--n}`]);
          } else {
            x *= x;
            steps.push([`Even exponent ${n}`, `Square the base; n becomes ${n / 2}`]);
            n /= 2;
          }
        }
        return { call, steps: [...summarizeTrace(steps), ['Multiplications', `Basic: ${basic} · Advanced: ${steps.length}`]], output: result.toExponential(8).replace(/e([+-])(\d)$/, (_, sign, digit) => `e${sign}0${digit}`) };
      },
    },
    exercises: [
      lab7Exercise('Count decimal digits', 'Count decimal digits by repeatedly dividing by 10 and dropping the remainder. Zero has one digit. Use no str, **, or pow. Explain the loop cost in the docstring.',
        'ספרו ספרות עשרוניות בחלוקות חוזרות ב־10 ובהשמטת השארית. לאפס יש ספרה אחת. אל תשתמשו ב־`str`, ב־`**` או ב־`pow`. הסבירו את עלות הלולאה במחרוזת התיעוד.',
        'def num_decimal_digits(n):\n    pass\n',
        'for n in (0, 5, 10, 87, 100, 10**14):\n    print(num_decimal_digits(n))', '1\n1\n2\n2\n3\n15',
        `def num_decimal_digits(n):
    """Use O(log(n + 1)) divisions; each division drops one digit."""
    digits = 1
    while n >= 10:
        n //= 10
        digits += 1
    return digits`,
        [['n //= 10', 'Integer division by 10 drops the rightmost digit. Starting at one counts the final digit and handles zero.', 'חלוקה שלמה ב־10 משמיטה את הספרה הימנית. ספירה מאחת כוללת את הספרה האחרונה ומטפלת גם באפס.']]),
      lab7Exercise('Compute a power by repeated multiplication', 'For a nonnegative exponent, start at 1.0 and reduce the exponent by one per multiplication. Use no ** or pow. Explain the time complexity in the docstring.',
        'למעריך אי־שלילי, התחילו ב־`1.0` והקטינו את המעריך באחת אחרי כל כפל. אל תשתמשו ב־`**` או ב־`pow`. הסבירו את סיבוכיות הזמן במחרוזת התיעוד.',
        'def power_basic(x, n):\n    pass\n',
        'print(power_basic(10, 2))\nprint(power_basic(2, 5))\nprint(power_basic(23, 0))\nprint(power_basic(-3, 3))', '100.0\n32.0\n1.0\n-27.0',
        `def power_basic(x, n):
    """Use O(n) multiplications for a nonnegative exponent."""
    result = 1.0
    while n > 0:
        result *= x
        n -= 1
    return result`,
        [['n -= 1', 'Each loop does one multiplication and consumes exactly one unit of the exponent.', 'כל איטרציה מבצעת כפל אחד ומקטינה את המעריך בדיוק באחת.']]),
      lab7Exercise('Compute a power by squaring', 'Use the odd/even recurrence for a nonnegative exponent. Use no ** or pow. Explain why the number of iterations grows logarithmically.',
        'השתמשו בנוסחת הנסיגה למעריך אי־שלילי לפי זוגיותו. אל תשתמשו ב־`**` או ב־`pow`. הסבירו למה מספר האיטרציות גדל לוגריתמית.',
        'def power_advanced(x, n):\n    pass\n',
        'print(power_advanced(2, 5))\nprint(power_advanced(23, 0))\nprint(power_advanced(-3, 4))\nprint(power_advanced(0.5, 10))', '32.0\n1.0\n81.0\n0.0009765625', lab7Power,
        [['result *= x', 'For an odd exponent, account for one factor so the remaining exponent becomes even.', 'כשהמעריך אי־זוגי, שומרים גורם אחד בתוצאה. המעריך שנותר זוגי.'],
         ['n //= 2', 'Squaring the base preserves the power while halving the even exponent. At most one odd step comes before each halving.', 'העלאת הבסיס בריבוע שומרת על ערך החזקה כשמחלקים מעריך זוגי בשתיים. לפני כל חצייה יש לכל היותר צעד אי־זוגי אחד.']]),
    ],
  },
  {
    id: 'prime-factorisation', title: '2 · Prime factorisation', heading: 'Peel off the smallest prime factor.',
    concept: 'Find the smallest prime factor, divide it out, and repeat with the quotient. Keep repeated factors. The number 1 has an empty factorisation.',
    hebrew: 'מצאו את הגורם הראשוני הקטן ביותר, חלקו בו וחזרו על התהליך עם המנה. שמרו גם גורמים חוזרים. ל־1 יש פירוק ריק.',
    model: 'Follow the shrinking quotient',
    trace: {
      fields: [['Positive integer', '100']],
      code: lab7Factorisation,
      run([value]) {
        let n = traceInteger(value, 1000000);
        const call = `prime_factorisation(${n})`;
        const result = [];
        const steps = [];
        while (n > 1) {
          let p = 2;
          while (p * p <= n && n % p !== 0) p += 1;
          if (p * p > n) p = n;
          result.push(p);
          steps.push([`Record factor ${p}`, `${n} ÷ ${p} = ${n / p}`]);
          n /= p;
        }
        return { call, steps: summarizeTrace(steps), output: listText(result) };
      },
    },
    exercises: [
      lab7Exercise('Return all prime factors', 'Document the recurrence for the base case and the smallest-prime-factor step. Define a documented helper and return the factors in nondecreasing order, including repeats.',
        'תעדו את נוסחת הנסיגה עבור מקרה הבסיס ועבור הצעד עם הגורם הראשוני הקטן ביותר. הגדירו פונקציית עזר מתועדת והחזירו את הגורמים בסדר שאינו יורד, כולל חזרות.',
        'def smallest_prime_factor(n):\n    pass\n\ndef prime_factorisation(n):\n    pass\n',
        'for n in (1, 9, 10, 42, 100, 97):\n    print(prime_factorisation(n))',
        '[]\n[3, 3]\n[2, 5]\n[2, 3, 7]\n[2, 2, 5, 5]\n[97]', lab7Factorisation,
        [['while divisor * divisor <= n:', 'A composite number has a divisor at most its square root. With no divisor by that point, n itself is prime.', 'למספר פריק יש מחלק שאינו גדול מהשורש שלו. אם לא נמצא מחלק עד אז, המספר עצמו ראשוני.'],
         ['n //= p', 'Removing one factor leaves the smaller instance n // p, even if the same prime will appear again.', 'הסרת גורם אחד משאירה את הבעיה הקטנה יותר `n // p`, גם אם אותו גורם ראשוני יופיע שוב.']]),
    ],
  },
  {
    id: 'root', title: '3 · Find a root', heading: 'Close in on the zero.',
    concept: 'For a continuous function, a negative left endpoint and a positive right endpoint trap at least one root. Bisection keeps that sign change while shrinking the interval.',
    hebrew: 'לפונקציה רציפה יש לפחות שורש אחד בין קצה שמאלי שערכו שלילי לקצה ימני שערכו חיובי. חציית הקטע שומרת על שינוי הסימן ומצמצמת את הטווח.',
    model: 'Watch the bracket shrink',
    trace: {
      fields: [['Left endpoint', '0'], ['Right endpoint', '2'], ['Tolerance', '0.001']],
      code: `${lab7Root}\n\ndef f(x):\n    return x * x - 2`,
      format: '.6f',
      run([left, right, tolerance]) {
        let a = lab7Number(left, 'the left endpoint', 100);
        let b = lab7Number(right, 'the right endpoint', 100);
        const eps = lab7Number(tolerance, 'the tolerance', 1);
        if (eps < 1e-9) throw Error('Choose a tolerance from 0.000000001 to 1.');
        if (!(a < b && a * a - 2 < 0 && b * b - 2 > 0)) throw Error('For f(x) = x² − 2, choose endpoints with f(left) < 0 < f(right). Try 0 and 2.');
        const call = `root(f, ${a}, ${b}, ${eps})`;
        const steps = [];
        while (true) {
          const middle = a + (b - a) / 2;
          const value = middle * middle - 2;
          const next = value < 0 ? 'move left bound' : 'move right bound';
          const done = value === 0 || (b - a) / 2 <= eps || middle === a || middle === b;
          steps.push([`Bracket [${a.toFixed(4)}, ${b.toFixed(4)}]`, `Midpoint ${middle.toFixed(6)} · ${done ? 'stop' : next}`]);
          if (done) return { call, steps: summarizeTrace(steps), output: middle.toFixed(6) };
          if (value < 0) a = middle;
          else b = middle;
        }
      },
    },
    exercises: [
      lab7Exercise('Approximate a root by bisection', 'Use f(a) < 0 < f(b). Return an exact midpoint root if you find one. Otherwise shrink the sign-changing bracket until its half-width is at most eps.',
        'השתמשו בתנאי `f(a) < 0 < f(b)`. אם נקודת האמצע היא שורש מדויק, החזירו אותה. אחרת צמצמו את הקטע שבו הסימן משתנה עד שחצי מרוחבו לכל היותר `eps`.',
        'def root(f, a, b, eps=1e-9):\n    pass\n',
        'from math import log, isclose\nprint(isclose(root(log, 0.1, 2), 1.0))\nprint(isclose(root(lambda x: 4*x - 10, 0, 10), 2.5))\nprint(isclose(root(lambda x: 1 - x*x, -2, 0), -1.0))\nprint(abs(root(lambda x: x*x - 2, 0, 2, 0.001) - 2**0.5) <= 0.001)',
        'True\nTrue\nTrue\nTrue', lab7Root,
        [['if value == 0 or (b - a) / 2 <= eps or middle in (a, b):', 'A midpoint is at most half the bracket width from any point inside it. The final check prevents a float that equals an endpoint from stalling the loop.', 'נקודת האמצע נמצאת במרחק של לכל היותר חצי מרוחב הקטע מכל נקודה בתוכו. הבדיקה האחרונה מונעת מצב שבו עיגול גורם לנקודת האמצע להיות שווה לקצה ולעצור את ההתקדמות.'],
         ['a = middle', 'When the midpoint is negative it can replace the negative endpoint, preserving the sign change.', 'כשהערך בנקודת האמצע שלילי, אפשר להחליף בה את הקצה השלילי ולשמור על שינוי הסימן.']]),
    ],
  },
  {
    id: 'two-sum', title: 'Bonus 4 · Two Sum', heading: 'Search the suffix for the missing partner.',
    concept: 'Visit first indexes in increasing order. For each one, binary search only the sorted suffix after it. The first match has the smallest possible first index.',
    hebrew: 'עברו על האינדקסים הראשונים בסדר עולה. לכל אחד, בצעו חיפוש בינארי רק בחלק הממוין שאחריו. ההתאמה הראשונה נותנת את האינדקס הראשון הקטן ביותר.',
    model: 'Probe candidate pairs',
    trace: {
      fields: [['Sorted distinct values', '1,3,7,9,12'], ['Target sum', '15']],
      code: lab7TwoSumSorted,
      run([text, targetText]) {
        const seq = parseIntegerList(text);
        if (seq.some((value, i) => i > 0 && value <= seq[i - 1])) throw Error('Enter distinct values in increasing order.');
        const x = lab7Number(targetText, 'the target', 2000000);
        const call = `two_sum_sorted(${listText(seq)}, ${x})`;
        const steps = [];
        for (let i = 0; i < seq.length - 1; i++) {
          let lo = i + 1;
          let hi = seq.length - 1;
          while (lo <= hi) {
            const j = Math.floor((lo + hi) / 2);
            const sum = seq[i] + seq[j];
            steps.push([`Indexes ${i} and ${j}`, `${seq[i]} + ${seq[j]} = ${sum}`]);
            if (sum === x) return { call, steps: summarizeTrace(steps), output: `(${i}, ${j})` };
            if (sum < x) lo = j + 1;
            else hi = j - 1;
          }
        }
        return { call, steps: summarizeTrace(steps), output: 'None' };
      },
    },
    exercises: [
      lab7Exercise('Two Sum for unsorted values', 'Return indexes (i, j) with i < j and values summing to x, or None. Choose the smallest possible i. Include overall and line-by-line complexity.',
        'החזירו אינדקסים `(i, j)` עם `i < j` שערכיהם מסתכמים ל־`x`, או `None`. בחרו את `i` הקטן ביותר האפשרי ותעדו את הסיבוכיות הכללית ושל כל שורה.',
        'def two_sum_unsorted(seq, x):\n    pass\n',
        'print(two_sum_unsorted([7, 1, 12, 9, 3], 15))\nprint(two_sum_unsorted([7, 1, 12, 9, 3], 20))\nprint(two_sum_unsorted([7, 1, 12, 9, 3], 10))\nprint(two_sum_unsorted([], 0))',
        '(2, 4)\nNone\n(0, 4)\nNone',
        `def two_sum_unsorted(seq, x):
    """Check at most n(n - 1)/2 pairs: O(n²) time, O(1) extra space."""
    for i in range(len(seq) - 1):           # O(n) iterations
        for j in range(i + 1, len(seq)):    # O(n) per i
            if seq[i] + seq[j] == x:        # O(1) per pair
                return i, j                 # O(1), once
    return None                             # O(1)`,
        [['for j in range(i + 1, len(seq)):    # O(n) per i', 'Starting after i avoids pairing an item with itself or checking a pair twice.', 'מתחילים אחרי `i` כדי לא לצרף איבר לעצמו או לבדוק שוב זוג שכבר נבדק.']]),
      lab7Exercise('Two Sum with binary search', 'For a sorted sequence, search only indexes after i. Use binary search so the worst-case time is O(n log n). Return the pair with the smallest i, or None, and annotate the complexity.',
        'ברצף ממוין, חפשו רק באינדקסים שאחרי `i`. השתמשו בחיפוש בינארי כך שזמן הריצה במקרה הגרוע יהיה `O(n log n)`. החזירו את הזוג עם `i` הקטן ביותר, או `None`, והוסיפו הערות סיבוכיות.',
        'def two_sum_sorted(seq, x):\n    pass\n',
        'print(two_sum_sorted([1, 3, 7, 9, 12], 15))\nprint(two_sum_sorted([1, 3, 7, 9, 12], 20))\nprint(two_sum_sorted([1, 3, 7, 9, 12], 10))\nprint(two_sum_sorted([-5, -2, 0, 3, 6], 1))',
        '(1, 4)\nNone\n(0, 3)\n(0, 4)', lab7TwoSumSorted,
        [['lo, hi = i + 1, len(seq) - 1        # O(1) per i', 'Only the suffix can contain a valid second index. Keeping it as index bounds avoids making a copy.', 'רק החלק שאחרי `i` יכול להכיל אינדקס שני מתאים. עבודה עם גבולות אינדקסים חוסכת העתקה.'],
         ['if pair_sum < x:                # O(1)', 'With i fixed and the suffix sorted, the pair sum increases with the second value. A sum that is too small eliminates the left half.', 'כאשר `i` קבוע והחלק שאחריו ממוין, סכום הזוג גדל עם הערך השני. סכום קטן מדי פוסל את החצי השמאלי.']]),
    ],
  },
];

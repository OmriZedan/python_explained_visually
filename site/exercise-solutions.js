const exerciseSolutions = {
  "2/warm-up": [
    {
      "code": "def divides(n, m):\n    return m % n == 0",
      "notes": [
        [
          2,
          "Read the argument order carefully. n divides m when m leaves no remainder after division by n.",
          "שימו לב לסדר הארגומנטים. `n` מחלק את `m` אם לא נשארת שארית כשמחלקים את `m` ב־`n`."
        ]
      ]
    },
    {
      "code": "def sign(n):\n    if n > 0:\n        return 1\n    if n < 0:\n        return -1\n    return 0",
      "notes": [
        [
          2,
          "The early return handles positives. The next branch handles negatives, leaving only zero.",
          "החזרה מוקדמת מטפלת במספרים חיוביים. התנאי הבא מטפל בשליליים, וכך נשאר רק המקרה של אפס."
        ]
      ]
    },
    {
      "code": "def sum_to(n):\n    return sum(range(1, n + 1))",
      "notes": [
        [
          2,
          "The stop in range is exclusive, so n + 1 makes the final value n.",
          "`range` לא כולל את נקודת העצירה. לכן `n + 1` גורם לכך שהערך האחרון יהיה `n`."
        ]
      ]
    }
  ],
  "2/leap-years": [
    {
      "code": "def is_leap_year(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)",
      "notes": [
        [
          2,
          "Ordinary years must divide by 4. For a century, the test on the right also requires divisibility by 400.",
          "השנה צריכה להתחלק ב־4. אם היא מתחלקת גם ב־100, היא חייבת להתחלק ב־400."
        ]
      ]
    },
    {
      "code": "from datetime import date\n\ndef is_leap_year(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\ndef leap_year_user_message(year):\n    \"\"\"Describe a Gregorian year relative to the current year.\"\"\"\n    current = date.today().year\n    leap = is_leap_year(year)\n    if year < current:\n        wording = 'was' if leap else 'was not'\n    elif year == current:\n        wording = 'is' if leap else 'is not'\n    else:\n        wording = 'will be' if leap else 'will not be'\n    return f'Year {year} {wording} a leap year'",
      "notes": [
        [
          8,
          "Read the current year at runtime so the wording changes as time passes.",
          "קוראים את השנה הנוכחית בזמן הריצה, כדי שהניסוח יתעדכן עם הזמן."
        ],
        [
          12,
          "The current year uses present tense. The leap-year Boolean independently controls whether to add ‘not’.",
          "לשנה הנוכחית משתמשים בזמן הווה. הבדיקה אם זו שנה מעוברת קובעת בנפרד אם להוסיף `not`."
        ]
      ]
    },
    {
      "code": "from datetime import date\n\ndef is_leap_year(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\ndef leap_year_user_message(year):\n    \"\"\"Describe a Gregorian year relative to the current year.\"\"\"\n    current = date.today().year\n    leap = is_leap_year(year)\n    if year < current:\n        wording = 'was' if leap else 'was not'\n    elif year == current:\n        wording = 'is' if leap else 'is not'\n    else:\n        wording = 'will be' if leap else 'will not be'\n    return f'Year {year} {wording} a leap year'\nwhile True:\n    year = input('Year: ')\n    if year == '':\n        break\n    print(leap_year_user_message(int(year)))",
      "notes": [
        [
          19,
          "Check for the empty line before calling int. It signals the end of input.",
          "בודקים אם השורה ריקה לפני שקוראים ל־`int`. שורה ריקה מסמנת את סוף הקלט."
        ],
        [
          21,
          "input returns text. Convert it to an integer before calling the leap-year function.",
          "`input` מחזירה טקסט. ממירים אותו למספר שלם לפני שקוראים לפונקציה שבודקת את השנה."
        ]
      ]
    }
  ],
  "2/triangular": [
    {
      "code": "def next_triangular_number(num):\n    \"\"\"Return the first triangular number at least num.\n\n    >>> next_triangular_number(25)\n    28\n    >>> next_triangular_number(1)\n    1\n    >>> next_triangular_number(6)\n    6\n    >>> next_triangular_number(7)\n    10\n    \"\"\"\n    row = total = 0\n    while total < num:\n        row += 1\n        total += row\n    return total",
      "notes": [
        [
          14,
          "Stop at the first total that reaches or passes num, including an exact match.",
          "עוצרים בסכום הראשון שמגיע ל־`num` או עובר אותו. גם שוויון מספיק."
        ],
        [
          16,
          "Each new row adds one more item than the previous row. The accumulated total is triangular.",
          "בכל שורה חדשה יש פריט אחד יותר מבשורה הקודמת. הסכום המצטבר הוא מספר משולשי."
        ]
      ]
    }
  ],
  "2/fibonacci": [
    {
      "code": "def even_fibonacci(n):\n    a, b = (0, 1)\n    while True:\n        if a % 2 == 0:\n            n -= 1\n            if n == 0:\n                return a\n        a, b = (b, a + b)",
      "notes": [
        [
          4,
          "Decrease the remaining count only when the current Fibonacci value is even. Zero counts first.",
          "מקטינים את הספירה רק כשאיבר פיבונאצ׳י הנוכחי זוגי. אפס נספר ראשון."
        ],
        [
          2,
          "The update uses both old values before writing either new value.",
          "פייתון מחשבת את שני הערכים החדשים לפי הערכים הישנים לפני שהיא מעדכנת את המשתנים."
        ]
      ]
    }
  ],
  "2/none": [
    {
      "code": "def end_price(purchase_price, category='other', best_before_days=None):\n    \"\"\"Return the sale price, treating None as no expiry discount.\"\"\"\n    price = purchase_price * 1.1\n    if best_before_days is not None:\n        if best_before_days <= 1:\n            price *= 0.4\n        elif best_before_days <= 3:\n            price *= 0.7\n    return price if category in ('fruit', 'vegetable') else price * 1.17",
      "notes": [
        [
          4,
          "Missing expiry days skip the expiry comparisons. A real number such as zero still goes through them.",
          "אם מספר הימים חסר, מדלגים על בדיקת התוקף. ערך מספרי כמו אפס עדיין נבדק."
        ],
        [
          9,
          "VAT is calculated after applying the discount, except for the two exempt categories.",
          "מחשבים מע״מ אחרי ההנחה. שתי הקטגוריות הפטורות לא מחויבות במע״מ."
        ]
      ]
    }
  ],
  "2/euler": [
    {
      "code": "def e_approximation(precision):\n    \"\"\"Return the first partial sum within the next-term cutoff.\"\"\"\n    total = term = 1\n    n = 1\n    while term / n > precision / 2:\n        term /= n\n        total += term\n        n += 1\n    return total",
      "notes": [
        [
          5,
          "This computes the next term without adding it. Stop as soon as it is no larger than half of precision.",
          "מחשבים את האיבר הבא בלי להוסיף אותו. עוצרים ברגע שהוא קטן ממחצית `precision` או שווה לה."
        ],
        [
          6,
          "Dividing the previous term by n grows the factorial in its denominator without an import.",
          "חלוקת האיבר הקודם ב־`n` מגדילה את העצרת שבמכנה בלי לייבא מודול."
        ]
      ]
    }
  ],
  "3/sequences": [
    {
      "code": "def first(seq):\n    return seq[0]",
      "notes": [
        [
          2,
          "Python indexes start at zero, so index 0 is the first item. The function expects a non-empty sequence.",
          "האינדקסים בפייתון מתחילים באפס, ולכן אינדקס 0 מצביע על הפריט הראשון. הפונקציה מצפה לרצף שאינו ריק."
        ]
      ]
    },
    {
      "code": "def last_or_none(seq):\n    return seq[-1] if seq else None",
      "notes": [
        [
          2,
          "Index -1 selects the last item. The conditional checks for an empty sequence before indexing.",
          "אינדקס `-1` מצביע על הפריט האחרון. התנאי בודק שהרצף אינו ריק לפני הגישה לפריט."
        ]
      ]
    },
    {
      "code": "def sum_up_to(n):\n    total = 0\n    for number in range(1, n + 1):\n        total += number\n    return total",
      "notes": [
        [
          3,
          "range excludes its endpoint. Adding one includes n.",
          "`range` לא כולל את נקודת העצירה. הוספת אחת כוללת את `n`."
        ]
      ]
    },
    {
      "code": "def sum_of_keys(dic):\n    return sum(dic.values())",
      "notes": [
        [
          2,
          "The function name says keys, but the handout asks for the numeric values. The sum of no values is zero.",
          "שם הפונקציה מזכיר מפתחות, אבל לפי התרגיל מסכמים את הערכים המספריים במילון. סכום של מילון ריק הוא אפס."
        ]
      ]
    }
  ],
  "3/ranges": [
    {
      "code": "def total(start, stop, step=1):\n    return sum(range(start, stop + (1 if step > 0 else -1), step))",
      "notes": [
        [
          2,
          "Step direction determines how to extend the exclusive boundary. The stop value is included only if the step lands on it.",
          "כיוון הצעד קובע איך להרחיב את גבול הטווח שאינו כלול. ערך הסיום ייכלל רק אם אחד הצעדים מגיע אליו בדיוק."
        ]
      ]
    }
  ],
  "3/addition-table": [
    {
      "code": "def addition_table(numbers):\n    return [[n + i for n in numbers] for i in (1, 2, 3)]",
      "notes": [
        [
          2,
          "The outer iteration makes one row per offset. The inner iteration adds that offset to every input value.",
          "הלולאה החיצונית יוצרת שורה לכל תוספת. הפנימית מוסיפה את אותה תוספת לכל ערך בקלט."
        ]
      ]
    },
    {
      "code": "def addition_table(numbers, offsets=(1, 2, 3)):\n    return [[n + i for n in numbers] for i in offsets]",
      "notes": [
        [
          1,
          "The tuple keeps old calls working. The loop also works with any supplied sequence of offsets.",
          "הטאפל שומר על ההתנהגות של הקריאות הקודמות. הלולאה עובדת גם עם רצף תוספות אחר שנמסר לפונקציה."
        ],
        [
          2,
          "Each new offset creates a fresh row to keep the table rectangular.",
          "לכל תוספת יוצרים שורה חדשה, כדי שלכל השורות בטבלה יהיה אותו מספר עמודות."
        ]
      ]
    }
  ],
  "3/text-analysis": [
    {
      "code": "from string import punctuation\n\ndef lower_case_word_list(text):\n    for mark in punctuation:\n        text = text.replace(mark, ' ')\n    return text.lower().split()",
      "notes": [
        [
          5,
          "Replace punctuation with spaces so words on either side stay separate. Then lowercase and split.",
          "מחליפים סימני פיסוק ברווחים כדי שמילים משני הצדדים יישארו נפרדות. אחר כך ממירים לאותיות קטנות ומפצלים."
        ]
      ]
    },
    {
      "code": "def word_frequencies(words):\n    counts = {}\n    for word in words:\n        counts[word] = counts.get(word, 0) + 1\n    frequencies = {}\n    for word in counts:\n        frequencies[word] = counts[word] / len(words)\n    return frequencies",
      "notes": [
        [
          4,
          "For a word seen for the first time, start its count at zero.",
          "כשמילה מופיעה לראשונה, מתחילים את הספירה שלה מאפס."
        ],
        [
          7,
          "Relative frequency uses the total word count, including repeats, as its denominator.",
          "בשכיחות יחסית מחלקים במספר כל המילים, כולל החזרות."
        ]
      ]
    },
    {
      "code": "def read_textfile(path):\n    with open(path) as f:\n        return f.read()",
      "notes": [
        [
          2,
          "The context manager closes the file when the block finishes, even though it returns from inside the block.",
          "`with` סוגר את הקובץ בסיום הבלוק, גם כשיוצאים מתוכו באמצעות `return`."
        ]
      ]
    },
    {
      "code": "books_a = [['the', 'wood', 'wood', 'wind', 'hill', 'oak'], ['wood', 'wind', 'hill', 'oak', 'stream']]\nbooks_b = [['the', 'sea', 'foam'], ['sea', 'boat']]\nstop_words = {'the'}\nfrom collections import Counter\nwords = [word for book in books_a for word in book]\nprint(len(set(words)))\nword, count = max(((w, c) for w, c in Counter(words).items() if w not in stop_words), key=lambda pair: pair[1])\nprint(word, f'{count / len(words):.3f}')\ncommon = set.intersection(*(set(book) for book in books_a))\nprint(len(common))\nprint(*sorted(common - set().union(*books_b))[:3])",
      "notes": [
        [
          7,
          "Count across all books together and exclude stop words when choosing the winner.",
          "סופרים מופעים בכל הספרים ביחד ומדלגים על מילות עצירה כשבוחרים את המילה השכיחה ביותר."
        ],
        [
          9,
          "Intersection keeps only words appearing in every book from Author A.",
          "חיתוך הקבוצות משאיר רק מילים שמופיעות בכל ספר של מחבר א׳."
        ]
      ]
    }
  ],
  "3/csv-bonus": [
    {
      "code": "def as_float(row):\n    return list(map(float, row))",
      "notes": [
        [
          2,
          "CSV fields are text. float converts each field, and list gathers the results.",
          "שדות בקובץ CSV הם טקסט. `float` ממירה כל שדה, ו־`list` אוספת את התוצאות."
        ]
      ]
    },
    {
      "code": "def scaled_row(row, factor):\n    return [v * factor for v in row]",
      "notes": [
        [
          2,
          "Each input value is multiplied by the same factor and stored in a new list.",
          "מכפילים כל ערך באותו גורם ושומרים את התוצאות ברשימה חדשה."
        ]
      ]
    },
    {
      "code": "def column(rows, index):\n    return [row[index] for row in rows]",
      "notes": [
        [
          2,
          "Reuse the same column index for every row.",
          "משתמשים באותו אינדקס של עמודה בכל שורה."
        ]
      ]
    },
    {
      "code": "def sum_of_rows(rows):\n    return [sum(col) for col in zip(*rows)]",
      "notes": [
        [
          2,
          "Unpacking the rows into zip groups values that share a column, which you can sum together.",
          "פריסת השורות כארגומנטים ל־`zip` מקבצת ערכים מאותה עמודה, ואז אפשר לסכם אותם ביחד."
        ]
      ]
    },
    {
      "code": "from datetime import date\n\ndef read_dates(path):\n    with open(path) as f:\n        return {str(i): date.fromisoformat(line.strip()) for i, line in enumerate(f, 1)}",
      "notes": [
        [
          5,
          "Start day IDs at one. Convert the ID to text and parse each stripped line as a date.",
          "מזהי הימים מתחילים ב־1. ממירים את המזהה לטקסט, מסירים רווחים ותווי שורה מהקצוות ומפרשים כל שורה כתאריך."
        ]
      ]
    }
  ],
  "4/warm-up": [
    {
      "code": "def value(s):\n    return int(s.replace(',', ''))",
      "notes": [
        [
          2,
          "Remove commas before int sees the text so only the sign and digits remain.",
          "מסירים את הפסיקים לפני הקריאה ל־`int`, כדי להשאיר רק את הספרות ואת סימן המספר."
        ]
      ]
    },
    {
      "code": "def is_even(n):\n    return n & 1 == 0",
      "notes": [
        [
          2,
          "Bitwise AND with 1 keeps only the lowest binary bit. A zero bit means the integer is even.",
          "פעולת AND עם 1 משאירה רק את הסיבית הימנית ביותר. אם היא אפס, המספר זוגי."
        ]
      ]
    },
    {
      "code": "def replace_nones(lst, x):\n    count = 0\n    for i in range(len(lst)):\n        if lst[i] is None:\n            lst[i] = x\n            count += 1\n    return count",
      "notes": [
        [
          5,
          "Assign through the existing list so the caller sees the change. Count only replacements.",
          "מעדכנים פריט ברשימה הקיימת, כדי שהקוד שקרא לפונקציה יראה את השינוי. סופרים רק החלפות."
        ]
      ]
    },
    {
      "code": "def replace(lst, d):\n    return [d.get(x, x) for x in lst]",
      "notes": [
        [
          2,
          "Use the mapped value when x is a key, and the original x otherwise. The comprehension makes a new list.",
          "אם `x` הוא מפתח במילון, משתמשים בערך ששויך לו. אחרת שומרים את `x`. ביטוי הרשימה יוצר רשימה חדשה."
        ]
      ]
    }
  ],
  "4/for-loops": [
    {
      "code": "def take_every(k, seq):\n    result = []\n    for index in range(0, len(seq), k):\n        result.append(seq[index])\n    return result",
      "notes": [
        [
          3,
          "Start at index zero and jump k positions each time. The last index must be below len(seq).",
          "מתחילים באינדקס אפס ומתקדמים ב־`k` מקומות בכל צעד. האינדקס האחרון חייב להיות קטן מ־`len(seq)`."
        ]
      ]
    },
    {
      "code": "def deltas(seq):\n    result = []\n    for index in range(1, len(seq)):\n        result.append(seq[index] - seq[index - 1])\n    return result",
      "notes": [
        [
          4,
          "Subtract the previous value from the current value. Starting at index one gives a previous neighbor.",
          "מחסרים את הערך הקודם מהערך הנוכחי. מתחילים באינדקס 1 כדי שלכל ערך שנבדק יהיה קודֵם."
        ]
      ]
    },
    {
      "code": "def elementwise_max(seq1, seq2):\n    result = []\n    for index in range(len(seq1)):\n        result.append(max(seq1[index], seq2[index]))\n    return result",
      "notes": [
        [
          4,
          "Read both values at the same index, then keep the larger one.",
          "קוראים את שני הערכים באותו אינדקס ושומרים את הגדול מביניהם."
        ]
      ]
    },
    {
      "code": "def count_greater_than(x, coll):\n    count = 0\n    for value in coll:\n        if value > x:\n            count += 1\n    return count",
      "notes": [
        [
          4,
          "Strictly greater excludes values that equal the threshold.",
          "ההשוואה משתמשת בגדול ממש, כך שערך ששווה לסף לא נספר."
        ]
      ]
    }
  ],
  "4/from-place-value": [
    {
      "code": "def integer_from_digits(digits, base=10):\n    return sum((d * base ** i for i, d in enumerate(reversed(digits))))",
      "notes": [
        [
          2,
          "Read digits from the right so exponent zero starts at the ones place.",
          "קוראים את הספרות מימין, כדי שחזקה אפס תתאים לספרת האחדות."
        ]
      ]
    },
    {
      "code": "from math import gcd\n\ndef fraction_from_digits(digits, base=10):\n    a = sum((d * base ** i for i, d in enumerate(reversed(digits))))\n    b = base ** len(digits)\n    g = gcd(a, b)\n    return (a // g, b // g)",
      "notes": [
        [
          5,
          "The number of places after the point determines the denominator before reduction.",
          "מספר הספרות אחרי הנקודה קובע את המכנה לפני הצמצום."
        ],
        [
          6,
          "Divide numerator and denominator by their greatest common divisor to get a reduced pair.",
          "מחלקים את המונה והמכנה במחלק המשותף הגדול ביותר כדי לקבל שבר מצומצם."
        ]
      ]
    },
    {
      "code": "from math import gcd\n\ndef fraction_from_radix_string(string, base=10):\n    whole, frac = string.split('.')\n    den = base ** len(frac)\n    n = int(whole + frac, base)\n    g = gcd(n, den)\n    return (n // g, den // g)",
      "notes": [
        [
          4,
          "Split at the radix point to count fractional places, then read all digits together as a numerator.",
          "מפצלים בנקודת הבסיס כדי לספור את הספרות שאחריה, ואז קוראים את כל הספרות ברצף כדי לקבל את המונה."
        ],
        [
          5,
          "Only the number of fractional places affects the denominator.",
          "רק מספר הספרות שאחרי הנקודה קובע את המכנה."
        ]
      ]
    }
  ],
  "4/to-place-value": [
    {
      "code": "def integer_digits(n, base=10):\n    out = []\n    while n:\n        n, d = divmod(n, base)\n        out.insert(0, d)\n    return out",
      "notes": [
        [
          4,
          "Dividing by the base gives the next quotient and the lowest remaining digit. Insert that digit at the front.",
          "חלוקה בבסיס נותנת את המנה הבאה ואת הספרה הימנית מבין הספרות שנותרו. מכניסים את הספרה בתחילת הרשימה."
        ]
      ]
    },
    {
      "code": "def fractional_digits(num, denum, base=10, max_digits=10):\n    out = []\n    r = num % denum\n    while r and len(out) < max_digits:\n        digit, r = divmod(r * base, denum)\n        out.append(digit)\n    return out",
      "notes": [
        [
          5,
          "Multiply the remainder by the base. The resulting quotient is the next digit, and the remainder feeds the next step.",
          "מכפילים את השארית בבסיס. המנה השלמה היא הספרה הבאה, והשארית משמשת בצעד הבא."
        ],
        [
          4,
          "The digit limit stops expansions that would otherwise repeat indefinitely.",
          "מגבלת הספרות עוצרת ייצוגים שעלולים להימשך בלי סוף."
        ]
      ]
    },
    {
      "code": "def radix_string(num, denum=1, base=10, max_digits=10):\n    symbols = '0123456789ABCDEF'\n    sign = '-' if num < 0 else ''\n    whole, remainder = divmod(abs(num), denum)\n    left = ''\n    while whole:\n        whole, digit = divmod(whole, base)\n        left = symbols[digit] + left\n    right = ''\n    while remainder and len(right) < max_digits:\n        digit, remainder = divmod(remainder * base, denum)\n        right += symbols[digit]\n    return sign + left + '.' + (right or '0')",
      "notes": [
        [
          4,
          "Split the absolute value into whole and fractional parts. Handle the sign separately.",
          "מפרידים את הערך המוחלט לחלק שלם ולחלק שברי. מטפלים בסימן בנפרד."
        ],
        [
          13,
          "When no fractional digits are produced, keep a zero after the point.",
          "אם לא התקבלו ספרות שבריות, משאירים אפס אחרי הנקודה."
        ]
      ]
    }
  ],
  "4/tables": [
    {
      "code": "def row_sums(tab):\n    return [sum(row) for row in tab]",
      "notes": [
        [
          2,
          "Each row is totaled independently, so there is one result per row.",
          "מסכמים כל שורה בפני עצמה, ולכן מתקבלת תוצאה אחת לכל שורה."
        ]
      ]
    },
    {
      "code": "def transposed(tab):\n    return [list(row) for row in zip(*tab)]",
      "notes": [
        [
          2,
          "zip groups values from matching positions across rows. Convert each group to a new row.",
          "`zip` מקבצת ערכים שנמצאים באותו מיקום בשורות שונות. כל קבוצה הופכת לשורה חדשה."
        ]
      ]
    },
    {
      "code": "def column_sums(tab):\n    return [sum(col) for col in zip(*tab)]",
      "notes": [
        [
          2,
          "Group the rows by column first, then add each group.",
          "מקבצים את הערכים לפי עמודות, ואז מסכמים כל קבוצה."
        ]
      ]
    },
    {
      "code": "def aggregated(tab, start, stop):\n    return tab[:start] + [[sum(col) for col in zip(*tab[start:stop])]] + tab[stop:]",
      "notes": [
        [
          2,
          "The slice includes start and excludes stop. Replace that slice with a single row of column sums.",
          "החיתוך כולל את `start` ולא את `stop`. מחליפים את החלק הזה בשורה אחת של סכומי עמודות."
        ]
      ]
    }
  ],
  "5/warm-up": [
    {
      "code": "def argmin(seq, start=0):\n    return min(range(start, len(seq)), key=lambda i: seq[i])",
      "notes": [
        [
          2,
          "The candidates are indexes. The key reads the value at each index without changing what min returns.",
          "המועמדים הם אינדקסים. פונקציית המפתח קוראת את הערך בכל אינדקס, אבל `min` עדיין מחזירה אינדקס."
        ]
      ]
    },
    {
      "code": "def top_k(coll, k):\n    return sorted(coll)[-k:]",
      "notes": [
        [
          2,
          "After sorting in ascending order, the final k entries are the largest and stay in ascending order.",
          "אחרי מיון בסדר עולה, `k` הפריטים האחרונים הם הגדולים ביותר ונשארים בסדר עולה."
        ]
      ]
    },
    {
      "code": "def lengths(seq):\n    return list(map(len, seq))",
      "notes": [
        [
          2,
          "Apply len once to each string, then collect the lengths into a list.",
          "מפעילים את `len` פעם אחת על כל מחרוזת, ואז אוספים את האורכים לרשימה."
        ]
      ]
    },
    {
      "code": "def keys_sorted_by_values(dic):\n    return sorted(dic, key=dic.get)",
      "notes": [
        [
          2,
          "The candidates are keys. The sort compares each key by looking up its associated value.",
          "המועמדים הם מפתחות המילון. המיון משווה ביניהם לפי הערך המשויך לכל מפתח."
        ]
      ]
    }
  ],
  "5/sorting": [
    {
      "code": "def lab_grade(grades):\n    return sum(sorted(grades)[2:]) / (len(grades) - 2)",
      "notes": [
        [
          2,
          "Sort a copy and skip its first two entries so the original stays intact and the lowest grades are excluded.",
          "ממיינים עותק ומדלגים על שני הפריטים הראשונים. כך ציוני המקור נשמרים ושני הציונים הנמוכים לא נספרים."
        ]
      ]
    },
    {
      "code": "def median(seq):\n    return sorted(seq)[(len(seq) - 1) // 2]",
      "notes": [
        [
          2,
          "This index selects the lower middle for even lengths and the only middle for odd lengths.",
          "האינדקס הזה בוחר את האיבר האמצעי התחתון כשהאורך זוגי, ואת האיבר האמצעי היחיד כשהאורך אי־זוגי."
        ]
      ]
    },
    {
      "code": "def is_permutation(seq1, seq2):\n    return sorted(seq1) == sorted(seq2)",
      "notes": [
        [
          2,
          "Sorting makes order irrelevant while keeping repeated values, so equality still checks multiplicity.",
          "המיון מבטל את חשיבות הסדר אבל משאיר חזרות. לכן ההשוואה עדיין בודקת כמה פעמים כל ערך מופיע."
        ]
      ]
    }
  ],
  "5/specifications": [
    {
      "code": "def contains_duplicates(seq):\n    seen = []\n    for item in seq:\n        if item in seen:\n            return True\n        seen.append(item)\n    return False",
      "notes": [
        [
          4,
          "Check whether this item matches one already visited, before adding it. This also works for items such as lists.",
          "לפני שמוסיפים את הפריט, בודקים אם הוא שווה לפריט שכבר ראינו. זה עובד גם כשהפריטים עצמם הם רשימות."
        ]
      ]
    },
    {
      "code": "def is_ordering(lst):\n    return bool(lst) and sorted(lst) == list(range(len(lst)))",
      "notes": [
        [
          2,
          "The reference contains every allowed index once. Sorting the candidate makes the two orders comparable.",
          "הרשימה להשוואה מכילה כל אינדקס מותר פעם אחת. מיון הקלט מאפשר להשוות ביניהן."
        ]
      ]
    },
    {
      "code": "def is_sorted(seq, order=None):\n    items = list(seq) if order is None else [seq[i] for i in order]\n    return items == sorted(items)",
      "notes": [
        [
          2,
          "Build the list in visit order before checking whether that list is nondecreasing.",
          "יוצרים רשימה לפי סדר האינדקסים הנתון, ואז בודקים אם הערכים בה לעולם לא יורדים."
        ]
      ]
    }
  ],
  "5/sort-keys": [
    {
      "code": "def sorted_by_sum(table):\n    return sorted(table, key=sum)",
      "notes": [
        [
          2,
          "Compare each row by its sum. sorted returns the original row objects in a new order.",
          "משווים בין השורות לפי הסכום של כל אחת. `sorted` מחזירה את שורות המקור בסדר חדש."
        ]
      ]
    },
    {
      "code": "def longest_word(string):\n    return max(string.split(), key=len)",
      "notes": [
        [
          2,
          "max compares lengths but returns the winning word, not its length.",
          "`max` משווה אורכים ומחזירה את המילה שנבחרה. האורך משמש רק להשוואה."
        ]
      ]
    },
    {
      "code": "def most_distinct_letters(word_list):\n    return max(word_list, key=lambda word: len(set(word)))",
      "notes": [
        [
          2,
          "A set keeps each letter once, so its length measures how many different letters the word contains.",
          "קבוצה שומרת כל אות פעם אחת. מספר הפריטים בקבוצה הוא מספר האותיות השונות במילה."
        ]
      ]
    },
    {
      "code": "def sorted_by_column(table, col):\n    return sorted(table, key=lambda row: row[col])",
      "notes": [
        [
          2,
          "Use the chosen column as the key for each entire row.",
          "משתמשים בערך מהעמודה שנבחרה כמפתח המיון של כל השורה."
        ]
      ]
    },
    {
      "code": "def sort(lst, key=None):\n    if key is None:\n        key = lambda item: item\n    for index in range(1, len(lst)):\n        item = lst[index]\n        position = index\n        while position > 0 and key(lst[position - 1]) > key(item):\n            lst[position] = lst[position - 1]\n            position -= 1\n        lst[position] = item",
      "notes": [
        [
          3,
          "When no key is supplied, compare the items themselves.",
          "אם לא נמסרה פונקציית מפתח, משווים את הפריטים עצמם."
        ],
        [
          7,
          "Compare the keys, but shift the original items in place. Strict comparison leaves equal keys in their original order.",
          "משווים את המפתחות ומזיזים את הפריטים בתוך הרשימה המקורית. השוואה של גדול ממש שומרת על הסדר המקורי של פריטים עם מפתחות שווים."
        ]
      ]
    }
  ],
  "5/argsort": [
    {
      "code": "def argsort(lst):\n    return sorted(range(len(lst)), key=lambda i: lst[i])",
      "notes": [
        [
          2,
          "Sort indexes rather than values. The key translates each index to the value used to order it.",
          "ממיינים את האינדקסים. פונקציית המפתח מתרגמת כל אינדקס לערך שלפיו ממיינים."
        ]
      ]
    },
    {
      "code": "def reordered(lst, order):\n    return [lst[i] for i in order]",
      "notes": [
        [
          2,
          "Each index pulls a value from the original list. This works on any parallel list with the same positions.",
          "כל אינדקס שולף ערך מרשימת המקור. אפשר להחיל אותו סדר גם על רשימה מקבילה עם אותם מיקומים."
        ]
      ]
    }
  ],
  "6/warm-up": [
    {
      "code": "def sum_up_to(n):\n    return sum(range(n))",
      "notes": [
        [
          2,
          "This lab sums from zero up to but excluding n, so range(n) gives exactly the requested terms.",
          "במעבדה הזו מסכמים מאפס ועד `n - 1`, ולכן `range(n)` נותן בדיוק את האיברים הדרושים."
        ]
      ]
    },
    {
      "code": "def integer_digits(n):\n    out = []\n    while n:\n        n, d = divmod(n, 2)\n        out.append(d)\n    return out",
      "notes": [
        [
          4,
          "The remainder is the next bit. Appending each remainder produces bits from least to most significant.",
          "השארית היא הסיבית הבאה. הוספת כל שארית לסוף יוצרת סדר מהסיבית הפחות משמעותית למשמעותית ביותר."
        ]
      ]
    },
    {
      "code": "def insert(lst, k):\n    item = lst[k]\n    i = k\n    while i > 0 and lst[i - 1] > item:\n        lst[i] = lst[i - 1]\n        i -= 1\n    lst[i] = item",
      "notes": [
        [
          5,
          "Move the larger neighbor right so there is space to place the saved item further left.",
          "מזיזים את השכן הגדול ימינה, כדי לפנות מקום לפריט ששמרנו במיקום שמאלה יותר."
        ]
      ]
    }
  ],
  "6/outliers": [
    {
      "code": "def mean(nums):\n    return sum(nums) / len(nums)",
      "notes": [
        [
          2,
          "Divide the total by the number of observations. The collection must be non-empty.",
          "מחלקים את הסכום במספר התצפיות. האוסף חייב להכיל לפחות תצפית אחת."
        ]
      ]
    },
    {
      "code": "def variance(nums):\n    m = sum(nums) / len(nums)\n    return sum(((x - m) ** 2 for x in nums)) / len(nums)",
      "notes": [
        [
          3,
          "Squaring each deviation keeps differences on either side of the mean from canceling. Divide by the full population size.",
          "העלאה בריבוע מונעת מסטיות משני צידי הממוצע לבטל זו את זו. מחלקים במספר התצפיות הכולל."
        ]
      ]
    },
    {
      "code": "def without_outliers(nums):\n    m = sum(nums) / len(nums)\n    s = (sum(((x - m) ** 2 for x in nums)) / len(nums)) ** 0.5\n    return [x for x in nums if abs(x - m) <= 2 * s]",
      "notes": [
        [
          4,
          "Use distance from the mean, and keep observations exactly at the two-standard-deviation boundary.",
          "משתמשים במרחק מהממוצע. שומרים גם תצפיות שנמצאות בדיוק במרחק שתי סטיות תקן."
        ]
      ]
    },
    {
      "code": "def mean_without_outliers(nums):\n    m = sum(nums) / len(nums)\n    s = (sum(((x - m) ** 2 for x in nums)) / len(nums)) ** 0.5\n    kept = [x for x in nums if abs(x - m) <= 2 * s]\n    return sum(kept) / len(kept)",
      "notes": [
        [
          5,
          "Recalculate the mean once on the filtered list. The filter itself uses the original mean and spread.",
          "מחשבים מחדש את הממוצע על הרשימה המסוננת. הסינון עצמו משתמש בממוצע ובפיזור של הרשימה המקורית."
        ]
      ]
    }
  ],
  "6/timing": [
    {
      "code": "from time import monotonic_ns\n\ndef time_integer_digits(n, reps=20):\n    out = []\n    for _ in range(reps):\n        start = monotonic_ns()\n        integer_digits(n)\n        out.append((monotonic_ns() - start) / 1000000.0)\n    return out",
      "notes": [
        [
          8,
          "Subtract the starting clock reading, then divide by one million to convert nanoseconds to milliseconds.",
          "מחסרים את קריאת השעון בתחילת המדידה ומחלקים במיליון כדי להמיר ננו־שניות למילי־שניות."
        ]
      ]
    },
    {
      "code": "from time import monotonic_ns\n\ndef time_function_with_warmup(func, inp, reps=20, warm_up=10):\n    for _ in range(warm_up):\n        func(inp)\n    out = []\n    for _ in range(reps):\n        start = monotonic_ns()\n        func(inp)\n        out.append((monotonic_ns() - start) / 1000000.0)\n    return out",
      "notes": [
        [
          4,
          "Run these calls before collecting samples. Their durations are intentionally left out.",
          "מבצעים את קריאות החימום לפני שאוספים מדידות. זמני החימום נשארים מחוץ לתוצאה."
        ],
        [
          7,
          "Only this loop produces measurements, so the return list has exactly reps entries.",
          "רק הלולאה הזו אוספת מדידות, ולכן ברשימה המוחזרת יש בדיוק `reps` ערכים."
        ]
      ]
    },
    {
      "code": "from time import monotonic_ns\n\ndef time_function(func, input_generator, reps=20, warm_up=10):\n    for _ in range(warm_up):\n        func(input_generator())\n    out = []\n    for _ in range(reps):\n        inp = input_generator()\n        start = monotonic_ns()\n        func(inp)\n        out.append((monotonic_ns() - start) / 1000000.0)\n    return out",
      "notes": [
        [
          8,
          "Create the fresh input before starting the clock. Mutating functions then get an untouched input each time.",
          "מכינים קלט חדש לפני שמפעילים את השעון. כך פונקציות שמשנות את הקלט מקבלות בכל פעם קלט שלא שונה."
        ],
        [
          5,
          "Warm-ups need fresh inputs too. Their calls are still outside the timing loop.",
          "גם קריאות החימום צריכות קלט חדש, והן עדיין מתבצעות מחוץ ללולאת המדידה."
        ]
      ]
    }
  ],
  "6/input-sizes": [
    {
      "code": "def identity_factory(n):\n    return lambda: n",
      "notes": [
        [
          2,
          "The returned function takes no arguments and remembers n from its enclosing factory call.",
          "הפונקציה המוחזרת לא מקבלת ארגומנטים וזוכרת את `n` מהקריאה לפונקציה שיצרה אותה."
        ]
      ]
    },
    {
      "code": "def inversely_sorted_list_generator_factory(n):\n    return lambda: list(range(n - 1, -1, -1))",
      "notes": [
        [
          2,
          "Build the list inside the returned function so each call receives its own list.",
          "בונים את הרשימה בתוך הפונקציה המוחזרת, כך שכל קריאה יוצרת רשימה משלה."
        ]
      ]
    },
    {
      "code": "def identity_factory(n):\n    return lambda: n\n\ndef time_function(func, input_generator, reps=20, warm_up=10):\n    return [func(input_generator()), reps, warm_up]\n\ndef time_accross_input_sizes(func, ns, input_generator_factory=identity_factory, reps=20, warm_up=10):\n    return [time_function(func, input_generator_factory(n), reps, warm_up) for n in ns]",
      "notes": [
        [
          8,
          "Create a generator for one size, then pass that function to time_function along with the requested counts.",
          "יוצרים פונקציה שמייצרת קלט בגודל מסוים, ואז מעבירים אותה ל־`time_function` עם מספר החזרות וקריאות החימום."
        ]
      ]
    }
  ],
  "6/growth": [
    {
      "code": "def reverse_shifts(n):\n    return n * (n - 1) // 2",
      "notes": [
        [
          2,
          "The reversed case shifts 0 items, then 1, then 2, and so on. Adding those counts gives this formula.",
          "בקלט בסדר הפוך מזיזים תחילה 0 פריטים, אחר כך 1, אחר כך 2 וכן הלאה. סכום ההזזות נותן את הנוסחה."
        ]
      ]
    }
  ],
  "6/efficiency": [
    {
      "code": "# O(n) time: one pass over n elements.\ndef cumulative_sums_efficient(lst):\n    out = []\n    total = 0\n    for x in lst:\n        total += x\n        out.append(total)\n    return out",
      "notes": [
        [
          6,
          "Carry the previous total forward. Each new prefix adds just one value instead of summing from scratch.",
          "שומרים את הסכום הקודם. לכל קידומת מוסיפים רק איבר אחד, במקום לסכם שוב מההתחלה."
        ]
      ]
    },
    {
      "code": "# O(n) time: one pass over n elements.\ndef inverted_efficient(lst):\n    return lst[::-1]",
      "notes": [
        [
          3,
          "A step of -1 traverses the list backwards and creates a copy in one pass.",
          "צעד של `-1` עובר על הרשימה מהסוף להתחלה ויוצר עותק במעבר אחד."
        ]
      ]
    }
  ]
};

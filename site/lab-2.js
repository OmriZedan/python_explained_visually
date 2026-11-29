const subjects = [
  {
    "id": "warm-up",
    "title": "Warm-up · Simple functions",
    "heading": "Write a function that returns a value.",
    "concept": "The handout starts with is_odd. The remainder operator % gives what is left after division. The comparison returns a Boolean.",
    "code": "def is_odd(n):\n    return n % 2 == 1\n\nprint(is_odd(5))\nprint(is_odd(8))",
    "output": "True\nFalse",
    "model": "Trace one call",
    "stages": [
      [
        "Argument",
        "5"
      ],
      [
        "Remainder",
        "5 % 2 → 1"
      ],
      [
        "Return value",
        "1 == 1 → True"
      ]
    ],
    "exercises": [
      {
        "title": "Divisibility",
        "prompt": "Write divides(n, m). Return whether the nonzero integer n divides m without a remainder.",
        "starter": "def divides(n, m):\n    pass\n",
        "expected": "True\nFalse\nTrue",
        "check": "print(divides(3, 12))\nprint(divides(5, 12))\nprint(divides(-3, 12))"
      },
      {
        "title": "Sign",
        "prompt": "Write sign so it returns 1 for positive numbers, 0 for zero, and -1 for negative numbers.",
        "starter": "def sign(n):\n    pass\n",
        "expected": "1\n0\n-1",
        "check": "for n in (2.5, 0, -4):\n    print(sign(n))"
      },
      {
        "title": "Sum from 1 to n",
        "prompt": "Define a function that returns the sum of the integers from 1 through n, inclusive. Use the name sum_to for the browser check.",
        "starter": "# Define sum_to(n) here.\n",
        "expected": "1\n15\n55",
        "check": "for n in (1, 5, 10):\n    print(sum_to(n))"
      }
    ]
  },
  {
    "id": "leap-years",
    "title": "1 · Leap years",
    "heading": "Check the century exception.",
    "concept": "A year divisible by 4 is a leap year. Century years must also be divisible by 400. The message then uses past, present, or future tense based on the current year.",
    "code": "year = 2100\nprint(year % 4 == 0)\nprint(year % 100 == 0)\nprint(year % 400 == 0)",
    "output": "True\nTrue\nFalse",
    "model": "Trace 2100",
    "stages": [
      [
        "Divisible by 4?",
        "Yes"
      ],
      [
        "Century year?",
        "Yes"
      ],
      [
        "Divisible by 400?",
        "No → not a leap year"
      ]
    ],
    "exercises": [
      {
        "title": "1.1 Is this a leap year?",
        "prompt": "Complete is_leap_year(year). Return True or False for a positive Gregorian year.",
        "starter": "def is_leap_year(year):\n    pass\n",
        "expected": "False\nTrue\nTrue\nFalse",
        "check": "for year in (1000, 2000, 2024, 2030):\n    print(is_leap_year(year))"
      },
      {
        "title": "1.2 Write the message",
        "prompt": "Use date.today().year and your is_leap_year function. Define leap_year_user_message(year) and document it with examples. Return the exact wording shown for past, present, and future years.",
        "starter": "from datetime import date\n\n# Bring over is_leap_year from 1.1 or paste it here.\n\n# Define leap_year_user_message(year) here.\n",
        "expected": "Year 2000 was a leap year\nYear 2100 will not be a leap year",
        "useLeapDraft": true,
        "check": "print(leap_year_user_message(2000))\nprint(leap_year_user_message(2100))",
        "dynamicYear": true
      },
      {
        "title": "1.3 Run the script",
        "prompt": "Write the loop for leap.py. Read a year with input(\"Year: \"), stop on an empty string, and print leap_year_user_message for each year. Here, the browser supplies 2020, 2021, 2300, and an empty string. In the lab file, import the function from lab2.py.",
        "starter": "# Bring over leap_year_user_message and its helper from 1.2.\n\n# Write the input loop here.\n",
        "expected": "Year: 2020\nYear 2020 was a leap year\nYear: 2021\nYear 2021 was not a leap year\nYear: 2300\nYear 2300 will not be a leap year\nYear: ",
        "useMessageDraft": true,
        "inputs": [
          "2020",
          "2021",
          "2300",
          ""
        ]
      }
    ]
  },
  {
    "id": "triangular",
    "title": "2 · Triangular numbers",
    "heading": "Add one more row.",
    "concept": "Triangular numbers are running sums of 1, 2, 3, and so on. A while loop keeps adding rows while the total is below the target.",
    "code": "target = 8\nrow, total = 0, 0\nwhile total < target:\n    row += 1\n    total += row\n    print(total)",
    "output": "1\n3\n6\n10",
    "model": "Rows added for target 8",
    "stages": [
      [
        "Add row 1",
        "● → 1"
      ],
      [
        "Add row 2",
        "● ● → 3"
      ],
      [
        "Add row 3",
        "● ● ● → 6"
      ],
      [
        "Add row 4",
        "● ● ● ● → 10; stop"
      ]
    ],
    "exercises": [
      {
        "title": "Find the next triangular number",
        "prompt": "Define next_triangular_number(num) with a while loop. Return the smallest triangular number at least num. Write a docstring with the handout example and three additional examples you verified.",
        "starter": "# Define next_triangular_number(num) here.\n",
        "expected": "28\n1\n6\n10",
        "check": "for num in (25, 1, 6, 7):\n    print(next_triangular_number(num))"
      }
    ]
  },
  {
    "id": "fibonacci",
    "title": "3 · Even Fibonacci numbers",
    "heading": "Count only the even terms.",
    "concept": "The sequence starts at 0 and 1. Each later term adds the two before it. Zero counts as the first even Fibonacci number.",
    "code": "a, b = 0, 1\nfor step in range(7):\n    print(a, a % 2 == 0)\n    a, b = b, a + b",
    "output": "0 True\n1 False\n1 False\n2 True\n3 False\n5 False\n8 True",
    "model": "Follow the even count",
    "stages": [
      [
        "First even term",
        "0"
      ],
      [
        "Skip these odd terms",
        "1, 1"
      ],
      [
        "Second even term",
        "2"
      ],
      [
        "Skip these odd terms",
        "3, 5"
      ],
      [
        "Third even term",
        "8"
      ]
    ],
    "exercises": [
      {
        "title": "Find the nth even Fibonacci number",
        "prompt": "Complete even_fibonacci(n). Return the nth even term, counting from 1 and including zero.",
        "starter": "def even_fibonacci(n):\n    pass\n",
        "expected": "0\n2\n8\n144\n196418",
        "check": "for n in (1, 2, 3, 5, 10):\n    print(even_fibonacci(n))"
      }
    ]
  },
  {
    "id": "none",
    "title": "4 · Defaults and None",
    "heading": "Handle a missing expiry date.",
    "concept": "Omitted arguments use their defaults. Here the category defaults to other and the expiry date defaults to None. Check for None before comparing the days with a number.",
    "code": "def describe_expiry(best_before_days=None):\n    if best_before_days is None:\n        return \"No expiry date\"\n    return f\"{best_before_days} days\"\n\nprint(describe_expiry())\nprint(describe_expiry(0))",
    "output": "No expiry date\n0 days",
    "model": "Follow the argument",
    "stages": [
      [
        "Argument omitted",
        "None → no expiry discount"
      ],
      [
        "Argument supplied",
        "0 → apply the days rules"
      ],
      [
        "Optional precision",
        "round(2.715) → 3; round(2.715, 1) → 2.7"
      ]
    ],
    "exercises": [
      {
        "title": "Update end_price",
        "prompt": "Finish the function with these rules: add 10% profit, then take 60% off for one day or less and 30% off for two or three days. Skip the discount when days are None or greater than three. Add 17% VAT after the discount except for fruit and vegetables. Update the docstring.",
        "starter": "def end_price(purchase_price, category=\"other\", best_before_days=None):\n    pass\n",
        "expected": "12.87\n11.00\n4.40\n7.70\n12.87",
        "check": "for args in ((10,), (10, \"fruit\"), (10, \"fruit\", 1), (10, \"vegetable\", 3), (10, \"other\", 4)):\n    print(f\"{end_price(*args):.2f}\")"
      }
    ]
  },
  {
    "id": "euler",
    "title": "Bonus 5 · Euler’s number",
    "heading": "Stop before the next small term.",
    "concept": "Approximate e by summing 1/n! starting at n = 0. Stop at the first partial sum whose next term is at most half the requested precision. You can get the next term by dividing the current one by the next index.",
    "code": "term, total = 1, 1\nfor n in range(1, 4):\n    term /= n\n    total += term\n    print(round(total, 6))",
    "output": "2.0\n2.5\n2.666667",
    "model": "Track the next term for precision 0.1",
    "stages": [
      [
        "After adding 1/2!",
        "Total 2.5; next term ≈ 0.166667"
      ],
      [
        "After adding 1/3!",
        "Total ≈ 2.666667; next term ≈ 0.041667"
      ],
      [
        "Compare with 0.05",
        "Stop at the first qualifying sum"
      ]
    ],
    "exercises": [
      {
        "title": "Approximate e to a precision",
        "prompt": "Define e_approximation(precision) and write a docstring with the handout examples. Return the first partial sum that meets the stopping rule. Use no imports. The browser rounds the return value to six places for comparison.",
        "starter": "# Define e_approximation(precision) here.\n",
        "expected": "2.666667\n2.716667\n2.718056\n2.718254",
        "check": "for precision in (0.1, 0.01, 0.001, 0.0001):\n    print(round(e_approximation(precision), 6))"
      }
    ]
  }
];

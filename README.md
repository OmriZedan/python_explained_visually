# Python Explained Visually

A teaching aid to help you figure out Python.

## Run locally

From the repository root, start the app with the `serve.py` launcher to see the startup banner and app link. Python 3 is required.

**macOS and Linux**

```sh
python3 serve.py
```

**Windows (PowerShell or Command Prompt)**

```powershell
py -3 serve.py
```

If you already started the app with `python3 -m http.server`, press Ctrl+C in that terminal before running the launcher so port 8000 is free.

Click the link in the startup banner or open [localhost:8000/#/](http://localhost:8000/#/) in your browser. Press Ctrl+C in the terminal to stop the server.

## Update from Git

With `serve.py` running, click **Git pull** in the app header. The current branch needs a configured upstream. A red dot appears when a background check finds commits on that upstream that are missing locally. The check runs when the page opens and about every two minutes while it is visible. Updates are fast-forward only. After success, the app tries to close its tab. If the browser keeps it open, close it manually or refresh to load the update. Restart `serve.py` if the update changes the launcher itself.

## Teach with Lab 2

Open a topic to see a worked example. Select **Do it yourself** to practice the corresponding handout tasks, or **Back to example** to review. The runner calls student functions with sample inputs and displays the returned values. For the leap-year script, the browser supplies sample inputs and runs the script with its helper in one editor. The handout assignment uses separate `lab2.py` and `leap.py` files.

The visual examples run offline. The practice page uses Pyodide and needs an internet connection when the runtime files are not cached.

## Teach with Lab 3

Open **Sequences and data** for animated examples and runnable exercises covering the warm-up, integer ranges, addition tables, text analysis, and the CSV/date bonus. Browser exercises use small sample texts and files. Use the course templates and supplied corpus for the full author comparison, and the local Matplotlib script for the final charts.

## Teach with Lab 4

Open **Loops and number bases** to trace list mutation, indexed selections, exact fraction conversion, radix long division, and table transposition. Practice pages cover the handout functions, including the bonus. The browser checks sample cases. Use the course template for the lab submission.

## Teach with Labs 5 and 6

**Sorting and sort keys** covers the lower median, permutation checks, custom keys, in-place sorting, and argsort. **Timing and efficiency** covers warm-up runs, outlier filtering, fresh inputs, generator factories, growth rates, and more efficient list operations. The browser timing exercise uses a deterministic clock to check the code. Use the course’s `timing.py` and Matplotlib for measured runtimes and the handout’s PDF plots.

## Teach with Lab 7

**Search and reduction** covers binary search, counting digits, repeated multiplication and exponentiation by squaring, prime factorisation, bisection, and the Two Sum bonus. Change the example inputs to see how the problem shrinks at each step.

## Worked solutions

Every practice page has a **Show me how** button. Hover over or focus highlighted lines to read explanations, or run the worked solution against the exercise’s samples. **Back to my code** restores the editor with the student’s draft.

## Project structure

- `site/lab-2.js` holds the examples, exercises, and sample checks.
- `site/lab-3.js` holds Lab 3 examples, exercises, and sample files.
- `site/lab-4.js` holds Lab 4 examples and exercises.
- `site/lab-5.js` and `site/lab-6.js` hold the sorting and timing lessons.
- `site/exercise-solutions.js` holds worked code and line annotations for Labs 2–6.
- `site/lab-7.js` holds the search and reduction lessons, worked solutions, and translations.
- `site/app.js` renders the pages and manages navigation and drafts.
- `site/python-worker.js` runs practice code in a browser worker.

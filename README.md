# Python Explained Visually

A desktop-first teaching aid. Lab 2 follows the handout’s warm-up, leap years, triangular numbers, even Fibonacci numbers, defaults and `None`, and the Euler’s number bonus.

## Run locally

From the repository root, run this with Python 3 installed:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

On Windows, replace `python3` with `py -3`. Open [localhost:8000](http://localhost:8000/) in your browser. Press Ctrl+C in the terminal to stop the server.

## Teach with Lab 2

Open a topic to see a worked example. Select **Do it yourself** to practice the corresponding handout tasks, or **Back to example** to review. The runner calls student functions with sample inputs and displays the returned values. For the leap-year script, the browser supplies sample inputs and runs the script with its helper in one editor. The handout assignment uses separate `lab2.py` and `leap.py` files.

The visual examples run offline. The practice page uses Pyodide and needs an internet connection when the runtime files are not cached.

## Teach with Lab 3

Open **Sequences and data** for animated examples and runnable exercises covering the warm-up, integer ranges, addition tables, text analysis, and the CSV/date bonus. Browser exercises use small sample texts and files. Use the course templates and supplied corpus for the full author comparison, and the local Matplotlib script for the final charts.

## Teach with Lab 4

Open **Loops and number bases** to trace list mutation, indexed selections, exact fraction conversion, radix long division, and table transposition. Practice pages cover the handout functions, including the bonus. The browser checks sample cases. Use the course template for the lab submission.

## Project structure

- `site/lab-2.js` holds the examples, exercises, and sample checks.
- `site/lab-3.js` holds Lab 3 examples, exercises, and sample files.
- `site/lab-4.js` holds Lab 4 examples and exercises.
- `site/app.js` renders the pages and manages navigation and drafts.
- `site/python-worker.js` runs practice code in a browser worker.

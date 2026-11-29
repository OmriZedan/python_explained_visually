# Python Explained Visually

A desktop-first teaching aid with interactive Python examples. Lab 2 contains an interactive `for` loop lesson. The other seven subjects are listed as in development.

## Run locally

From the repository root, run this with Python 3 installed:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

On Windows, replace `python3` with `py -3`. Open [localhost:8000](http://localhost:8000/) in your browser. Press Ctrl+C in the terminal to stop the server.

The site uses plain HTML, CSS, and JavaScript. The visual example runs offline. The practice page runs Python in the browser using Pyodide, which it downloads from jsDelivr when you run code. The practice runner requires an internet connection when those files are not cached.

## Teach with the first lesson

Open **Lab 02 → For loops**. Ask the student to predict the output, then use **Step** to alternate between assigning an item and executing the loop body. After the final step, ask what value `number` still holds. Use **Reset** to run it again. Then open **Do it yourself**, fill in the expression in the editor, and use **Run code** to compare your output with the target.

## Project structure

- `site/index.html` holds the shared page and navigation.
- `site/style.css` holds the visual design and lesson layout.
- `site/app.js` holds the lab catalog, page routes, loop simulation, and practice page.
- `site/python-worker.js` runs practice code in a browser worker.

Each lesson can have its own visualization and URL. Hash routes support direct links and browser history on a static server.

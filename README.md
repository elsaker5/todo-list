# To-Do List

A small to-do app that runs in the browser. You can add tasks, tick them off, delete them and filter the list. The tasks are saved in the browser, so the list is still there after a reload.

**Live demo:** https://elsaker5.github.io/todo-list/

## What it does

- Add a task from the input at the top.
- Tick a task to mark it done, and its text gets a line through it.
- Delete a task with the × button.
- Filter the list with All, Active and Completed.
- A counter in the header shows how many tasks are still open.
- Tasks are saved in `localStorage`, so they survive a reload or closing the tab.
- A short message shows when the list is empty.

## Built with

- HTML5
- CSS: a little custom CSS for the background and the frosted glass card, on top of Bootstrap's layout and components
- Bootstrap 5.3 (via CDN)
- Vanilla JavaScript, no framework and no build step
- `localStorage` for saving the tasks
- SweetAlert2 (via CDN) for the small popups after adding, finishing and deleting a task

The page layout and styling are HTML, CSS and Bootstrap. The JavaScript is the part I wrote.

## How it works

All the logic is in `Js/index.js`.

- The form listens for `submit` and calls `preventDefault()` so the page does not reload. The new task is pushed to an array as an object `{ text, done }`.
- `Render()` builds the list from that array and writes it into the page with `innerHTML`. It also updates the counter and shows or hides the empty message.
- Each checkbox and delete button passes the task's index to a function. That function changes the array, saves it and calls `Render()` again.
- The array is saved with `JSON.stringify` under the key `dataStorage` and read back with `JSON.parse` when the page loads.
- The filter buttons keep the current filter in a variable, and `Render()` skips the tasks that do not match it.

## Run it locally

There is nothing to install and nothing to build.

1. Clone the repo:

   ```bash
   git clone https://github.com/elsaker5/todo-list.git
   cd todo-list
   ```

2. Open `index.html` in your browser.

Or run a small local server, which is closer to how it works online:

```bash
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## What I want to add next

- Edit the text of a task after adding it.
- Move the CSS out of `index.html` into its own file.
- A dark and light theme switch.

## About

I am learning front-end development and building small projects to practise. This one was for DOM events, arrays of objects, rendering a list with JavaScript and saving data with `localStorage`.

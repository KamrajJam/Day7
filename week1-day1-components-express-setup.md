# Week 1 - Day 1 (Monday): Deep Dive
### Angular Components, Templates, Data Binding + Express Setup, Routing Basics, Req/Res Cycle

---

## 1. Angular Components

**What it means:** A component is the basic building block of an Angular app — it controls a piece of the screen (a "view"). Every component has 3 main parts: a **TypeScript class** (logic/data), an **HTML template** (what's shown), and **CSS** (styling).

**Anatomy of a component:**
```typescript
// task-list.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-task-list',       // how you use it in HTML: <app-task-list></app-task-list>
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  title: string = 'My Tasks';      // this is a property - can be shown in the template
}
```

```html
<!-- task-list.component.html -->
<h2>{{ title }}</h2>
```

**Standalone components (modern Angular, v14+ — worth knowing since you said Angular v2-v19):**
```typescript
@Component({
  selector: 'app-task-list',
  standalone: true,        // no NgModule needed
  imports: [CommonModule],  // import what this component needs directly
  templateUrl: './task-list.component.html'
})
export class TaskListComponent { }
```

**Common interview question:**
> "What is a component in Angular, and what are its main parts?"

**Model spoken answer:**
> "A component controls a section of the UI. It has three main parts: a TypeScript class that holds the data and logic, an HTML template that defines what's displayed, and a CSS file for styling. The @Component decorator connects these three together, and the selector defines the custom HTML tag used to include this component elsewhere."

**Common interview question:**
> "What is the difference between a standalone component and a component that belongs to an NgModule?"

**Model spoken answer:**
> "A standalone component doesn't need to be declared inside an NgModule — it imports what it needs directly, using the imports array inside the @Component decorator. This was introduced to simplify Angular apps and reduce boilerplate. Older Angular projects use NgModules to group components, but newer Angular versions default to standalone components."

---

## 2. Templates

**What it means:** The HTML file (or inline template) that defines what a component displays. Angular templates support special syntax on top of regular HTML — interpolation, bindings, directives.

```typescript
@Component({
  selector: 'app-example',
  template: `<h1>{{ title }}</h1>`  // inline template - alternative to templateUrl
})
```

---

## 3. Data Binding — Interpolation

**What it means:** Displaying a component's TypeScript property value inside the HTML, using double curly braces `{{ }}`. This is **one-way**, from the component class to the template.

```typescript
export class TaskListComponent {
  title = 'My Tasks';
  taskCount = 5;
  isUrgent = true;
}
```
```html
<h2>{{ title }}</h2>
<p>You have {{ taskCount }} tasks</p>
<p>Urgent: {{ isUrgent }}</p>
<p>{{ 2 + 2 }}</p>              <!-- expressions work too - shows 4 -->
<p>{{ title.toUpperCase() }}</p> <!-- method calls work too -->
```

**Common interview question:**
> "What is interpolation in Angular?"

**Model spoken answer:**
> "Interpolation is a one-way data binding technique that displays a component's property value inside the HTML template, using double curly braces. It can also evaluate simple expressions, like calling a method or doing basic math, directly inside the braces. Angular automatically updates the displayed value whenever the underlying property changes."

---

## 4. Data Binding — Property Binding

**What it means:** Binding a component property to an **HTML element's property** (not just displaying text) — using square brackets `[ ]`. Used for things like `disabled`, `src`, `href`, `class`, custom `@Input()` properties.

```typescript
export class TaskListComponent {
  imageUrl = 'https://example.com/logo.png';
  isDisabled = true;
}
```
```html
<img [src]="imageUrl">
<button [disabled]="isDisabled">Submit</button>
<div [class.active]="isDisabled">Status box</div>
```

**Common interview question:**
> "What's the difference between interpolation and property binding? Can't you just use interpolation everywhere?"

**Model spoken answer:**
> "Interpolation only works for displaying text content inside an element. Property binding is used to bind a value to an actual DOM property, like the src of an image, or whether a button is disabled. Interpolation is really just a simpler syntax on top of property binding for the specific case of text content — for anything else, like boolean properties such as disabled, we need property binding with square brackets, not interpolation."

**Interpolation vs property binding for src (a subtle detail interviewers like):**
```html
<!-- Both work for simple strings, but property binding is preferred, especially for non-string values -->
<img src="{{ imageUrl }}">   <!-- interpolation - works, but less flexible -->
<img [src]="imageUrl">        <!-- property binding - preferred, more explicit -->
```

---

## 5. Data Binding — Event Binding

**What it means:** Listening to a DOM event (click, input, submit, etc.) and calling a component method when it happens — using parentheses `( )`.

```typescript
export class TaskListComponent {
  taskCount = 0;

  addTask() {
    this.taskCount++;
  }

  onInputChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    console.log(value);
  }
}
```
```html
<button (click)="addTask()">Add Task</button>
<p>Count: {{ taskCount }}</p>

<input (input)="onInputChange($event)">

<!-- passing data along with the event -->
<button (click)="addTask('urgent')">Add Urgent Task</button>
```

**Common interview question:**
> "What is event binding, and how do you pass data from the template to the component method?"

**Model spoken answer:**
> "Event binding listens for a DOM event, like a click or input change, and calls a method on the component when it happens, using parentheses around the event name. To access the actual event object, we use the special variable dollar-event as the argument, which gives access to things like the input's value. We can also pass custom data directly, alongside or instead of the event object."

---

## Quick Summary Table (say this out loud as a fast recap)

| Binding Type | Syntax | Direction | Used For |
|---|---|---|---|
| Interpolation | `{{ value }}` | Component → Template | Displaying text |
| Property Binding | `[property]="value"` | Component → Template | Setting DOM properties |
| Event Binding | `(event)="method()"` | Template → Component | Responding to user actions |

---

## Express: Setup

**What it means:** Express is a minimal Node.js web framework used to build APIs and web servers quickly, without writing raw Node HTTP handling code.

```javascript
// Install: npm install express
const express = require('express');
const app = express();

app.use(express.json()); // built-in middleware - parses JSON request bodies automatically

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

**Common interview question:**
> "What is Express, and why use it instead of Node's built-in HTTP module?"

**Model spoken answer:**
> "Express is a lightweight framework built on top of Node's HTTP module. It gives us simpler routing, middleware support, and request/response handling, without writing a lot of repetitive code manually. Node's raw HTTP module can do the same things, but Express makes it much faster to set up and much easier to organize as the app grows."

---

## Express: Routing Basics

**What it means:** Defining which function runs for a specific HTTP method (GET, POST, PUT, DELETE) and URL path.

```javascript
app.get('/tasks', (req, res) => {
  res.send('Here are all tasks');
});

app.get('/tasks/:id', (req, res) => {   // :id is a route parameter
  const taskId = req.params.id;
  res.send(`Task with id: ${taskId}`);
});

app.post('/tasks', (req, res) => {
  const newTask = req.body;   // needs express.json() middleware to work
  res.status(201).send(`Created task: ${newTask.title}`);
});

app.put('/tasks/:id', (req, res) => {
  res.send(`Updated task ${req.params.id}`);
});

app.delete('/tasks/:id', (req, res) => {
  res.send(`Deleted task ${req.params.id}`);
});
```

**Common interview question:**
> "What is the difference between route parameters and query parameters?"

**Model spoken answer:**
> "Route parameters are part of the URL path itself, like /tasks/5, where 5 is the id, and we access it with req.params. Query parameters come after a question mark, like /tasks?status=done, and we access them with req.query. Route parameters are usually used for identifying a specific resource, while query parameters are used for filtering, sorting, or optional settings."

```javascript
// Query parameter example
app.get('/tasks', (req, res) => {
  const status = req.query.status; // /tasks?status=done -> "done"
  res.send(`Filtering by status: ${status}`);
});
```

**Using a Router to organize routes (worth knowing, cleaner for real projects):**
```javascript
// taskRoutes.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.send('All tasks'));
router.get('/:id', (req, res) => res.send(`Task ${req.params.id}`));

module.exports = router;

// In main app file:
const taskRoutes = require('./taskRoutes');
app.use('/tasks', taskRoutes); // all routes here are prefixed with /tasks
```

---

## Express: The Request/Response Cycle

**What it means:** The full journey of one HTTP request — from arriving at the server, through any middleware, to the final route handler, and back out as a response.

```
Client sends request
      ↓
Express receives it
      ↓
Middleware runs in order (e.g., express.json(), logging, auth check)
      ↓
Matching route handler runs (app.get, app.post, etc.)
      ↓
Handler sends a response (res.send, res.json, res.status().send())
      ↓
Client receives the response
```

**Key objects:**
- **`req` (request)** — everything about the incoming request: `req.params`, `req.query`, `req.body`, `req.headers`
- **`res` (response)** — used to send data back: `res.send()`, `res.json()`, `res.status()`

```javascript
app.get('/tasks/:id', (req, res) => {
  console.log(req.params);  // route params
  console.log(req.query);   // query string params
  console.log(req.headers); // request headers

  res.status(200).json({ id: req.params.id, title: "Sample Task" });
});
```

**Important: every route handler MUST send a response, or the request hangs forever:**
```javascript
// BAD - request never completes, client waits forever
app.get('/tasks', (req, res) => {
  console.log('got request'); // no res.send() or res.json() - BUG
});

// GOOD
app.get('/tasks', (req, res) => {
  res.json({ message: 'ok' });
});
```

**Common interview question:**
> "Can you explain the request-response cycle in Express?"

**Model spoken answer:**
> "When a client sends a request, Express receives it and passes it through any middleware functions in order, like JSON parsing or authentication checks. Once it reaches the matching route handler, based on the URL and HTTP method, that handler processes the request using the req object, and sends back a response using the res object, like res.json or res.send. Every request must end with a response, or the client will keep waiting until it times out."

---

## Today's Practice Task: Build a Static Component with a Hardcoded List

**Angular side:**
```typescript
// task-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Task {
  id: number;
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {
  title = 'My Tasks';

  tasks: Task[] = [
    { id: 1, title: 'Learn Angular data binding', done: true },
    { id: 2, title: 'Set up Express server', done: true },
    { id: 3, title: 'Build task list component', done: false }
  ];

  taskCount = this.tasks.length;

  markDone(task: Task) {
    task.done = true;
  }
}
```

```html
<!-- task-list.component.html -->
<h2>{{ title }}</h2>
<p>Total tasks: {{ taskCount }}</p>

<ul>
  <li *ngFor="let task of tasks">
    {{ task.title }} - 
    <span [class.done]="task.done">{{ task.done ? 'Done' : 'Pending' }}</span>
    <button (click)="markDone(task)" [disabled]="task.done">Mark Done</button>
  </li>
</ul>
```

*(Note: `*ngFor` is a directive you'll cover formally tomorrow — it's used here already just so today's component actually displays the list. Don't worry about fully understanding it yet.)*

**Express side:**
```javascript
// server.js
const express = require('express');
const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: 'Learn Angular data binding', done: true },
  { id: 2, title: 'Set up Express server', done: true },
  { id: 3, title: 'Build task list component', done: false }
];

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

**Do this now:**
```json
{
  "step_1": "Create a new Angular project (ng new task-app) and add this component, confirm it renders the hardcoded list correctly",
  "step_2": "Set up a separate folder for the Express server, run 'npm init -y' then 'npm install express', add server.js above",
  "step_3": "Run the Express server, test /tasks and /tasks/1 in your browser or Postman - confirm you get JSON back",
  "step_4": "Record yourself explaining out loud: what's the difference between interpolation, property binding, and event binding, using YOUR component as the example"
}
```

**Note:** today's Angular list is still hardcoded (not from the Express API yet) — that connection happens on Thursday when you cover HttpClient. Today is purely about getting both sides working independently first.

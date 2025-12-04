
let todos = [
  { id: 1, title: "Learn Playwright", completed: false },
  { id: 2, title: "Practice Cypress", completed: true }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(todos);
  }

  if (req.method === "POST") {
    const { title } = req.body || {};

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newTodo = { id: todos.length + 1, title, completed: false };
    todos.push(newTodo);
    return res.status(201).json(newTodo);
  }

  return res.status(405).json({ message: "Method not allowed" });
}

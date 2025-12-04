
let users = [
  { id: 1, name: "Priyanka", email: "priyanka@example.com", role: "admin" },
  { id: 2, name: "Test User", email: "testuser@example.com", role: "student" }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(users);
  }

  if (req.method === "POST") {
    const { name, email, role } = req.body || {};

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const newUser = {
      id: users.length + 1,
      name,
      email,
      role: role || "student"
    };

    users.push(newUser);
    return res.status(201).json(newUser);
  }

  return res.status(405).json({ message: "Method not allowed" });
}


export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { email, password } = req.body || {};

  if (email === "admin@automationwithpriyanka.com" && password === "Admin@123") {
    return res.status(200).json({ success: true, token: "fake-jwt-token", role: "admin" });
  }

  return res.status(401).json({ success: false, message: "Invalid credentials" });
}


export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  setTimeout(() => {
    res.status(200).json({ message: "This response was delayed by 5 seconds" });
  }, 5000);
}

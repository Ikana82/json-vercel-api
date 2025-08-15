import { readFile } from "fs/promises";
import path from "path";

export default async function handler(req, res) {
  try {
    const filePath = path.join(process.cwd(), "db.json");
    const jsonData = await readFile(filePath, "utf-8");
    const data = JSON.parse(jsonData);

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to read JSON file" });
  }
}

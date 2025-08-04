import * as fs from "fs/promises";
import * as path from "path";
import pdf from "pdf-parse";

export async function readFileContent(filePath: string): Promise<string> {
  const ext = path.extname(filePath).toLowerCase();
  let content = "";

  if (ext === ".txt") {
    content = await fs.readFile(filePath, "utf-8");
  } else if (ext === ".pdf") {
    const dataBuffer = await fs.readFile(filePath);
    const pdfData = await pdf(dataBuffer);
    content = pdfData.text;
  } else {
    throw new Error(
      "Unsupported file type. Please provide a .txt or .pdf file."
    );
  }

  return content;
}

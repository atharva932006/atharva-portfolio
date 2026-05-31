import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Prepare log data
    const logEntry = `
[${new Date().toISOString()}]
Name: ${name}
Email: ${email}
Subject: ${subject}
Message: ${message}
--------------------------------------
`;

    // Append submission to a contacts log file in the root of the project
    const logPath = path.join(process.cwd(), "contacts.log");
    fs.appendFileSync(logPath, logEntry, "utf8");

    return NextResponse.json({ success: true, message: "Inquiry received" }, { status: 200 });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

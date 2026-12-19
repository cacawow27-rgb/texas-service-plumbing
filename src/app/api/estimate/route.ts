import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

interface EstimateSubmission {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  city: string;
  message: string;
  attachmentNames: string[];
  deliveryStatus: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const fullName = String(formData.get("fullName") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const serviceRequired = String(formData.get("serviceRequired") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!fullName || !phone || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Full name, phone number, email, and message are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const attachmentFiles = formData.getAll("attachments").filter(
      (item): item is File => item instanceof File && item.size > 0
    );

    if (attachmentFiles.length > 4) {
      return NextResponse.json(
        { ok: false, error: "A maximum of 4 image attachments is allowed." },
        { status: 400 }
      );
    }

    const attachmentNames: string[] = [];
    const resendAttachments: { filename: string; content: string }[] = [];

    for (const file of attachmentFiles) {
      if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { ok: false, error: `Invalid attachment "${file.name}". Only images up to 5 MB are allowed.` },
          { status: 400 }
        );
      }
      attachmentNames.push(file.name);
      const buf = Buffer.from(await file.arrayBuffer());
      resendAttachments.push({
        filename: file.name,
        content: buf.toString("base64"),
      });
    }

    const submission: EstimateSubmission = {
      id: `est_${Date.now()}`,
      createdAt: new Date().toISOString(),
      fullName,
      phone,
      email,
      serviceRequired: serviceRequired || "Not specified",
      city: city || "Not specified",
      message,
      attachmentNames,
      deliveryStatus: "stored",
    };

    // 1. Optional Resend Email Delivery
    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.ESTIMATE_RECIPIENT_EMAIL || "texasserviceplumbing@hotmail.com";
    const fromEmail = process.env.ESTIMATE_FROM_EMAIL || "estimates@texasserviceplumbing.com";

    if (resendKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          reply_to: email,
          subject: `New Estimate Request: ${submission.serviceRequired} — ${fullName}`,
          text: [
            `New Estimate Request for Texas Service Plumbing`,
            `------------------------------------------------`,
            `Name: ${fullName}`,
            `Phone: ${phone}`,
            `Email: ${email}`,
            `Service: ${submission.serviceRequired}`,
            `City: ${submission.city}`,
            `Attachments: ${attachmentNames.length ? attachmentNames.join(", ") : "None"}`,
            ``,
            `Message:`,
            message,
          ].join("\n"),
          attachments: resendAttachments.length ? resendAttachments : undefined,
        }),
      });

      if (!emailRes.ok) {
        const errBody = await emailRes.text();
        console.error("Resend delivery failed:", errBody);
        return NextResponse.json(
          {
            ok: false,
            error: "Email notification failed. Please call (214) 524-9869 directly.",
          },
          { status: 502 }
        );
      }
      submission.deliveryStatus = "emailed";
    }

    // 2. Optional Webhook Delivery
    const webhookUrl = process.env.ESTIMATE_WEBHOOK_URL;
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      if (!hookRes.ok) {
        console.error("Webhook delivery failed:", hookRes.status);
      } else if (submission.deliveryStatus === "stored") {
        submission.deliveryStatus = "webhook_sent";
      }
    }

    // 3. Persist submission locally (best-effort; may be unavailable on serverless hosts)
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      let existing: EstimateSubmission[] = [];
      try {
        const raw = await fs.readFile(SUBMISSIONS_FILE, "utf-8");
        existing = JSON.parse(raw);
      } catch {
        existing = [];
      }
      existing.unshift(submission);
      await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(existing.slice(0, 200), null, 2), "utf-8");
    } catch (persistErr) {
      console.warn("Local submission persistence skipped:", persistErr);
    }

    return NextResponse.json({
      ok: true,
      id: submission.id,
      deliveryStatus: submission.deliveryStatus,
      message:
        "Thank you! Your estimate request has been received. For urgent plumbing needs during business hours, call (214) 524-9869.",
    });
  } catch (err) {
    console.error("Estimate API error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected server error. Please call (214) 524-9869." },
      { status: 500 }
    );
  }
}

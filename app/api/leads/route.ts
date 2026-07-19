import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  // أضفنا هدول لدعم الشات بوت في الـ MVP
  type?: "chat" | "form";
  message?: string;
}

// --- Mock "background job": sends a real email via Nodemailer -------------
async function sendNotificationEmail(lead: LeadPayload) {
  const hasRealSmtp = process.env.SMTP_HOST && process.env.SMTP_USER;

  const transporter = hasRealSmtp
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })
    : nodemailer.createTransport(await getEtherealTestAccount());

  const info = await transporter.sendMail({
    from: '"Justefy" <no-reply@justefy.com>',
    to: process.env.NOTIFY_TO || "sales@justefy.com",
    subject: `New Lead: ${lead.name}`,
    text: `New lead submitted on the Justefy landing page.

Name: ${lead.name}
Email: ${lead.email}
Phone: ${lead.phone || "-"}
Company: ${lead.company || "-"}`,
  });

  console.log(`[Background Mail] Email sent successfully to ${info.envelope.to}`);
  if (!hasRealSmtp) {
    console.log(`[Background Mail] Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
  }
}

async function getEtherealTestAccount() {
  const testAccount = await nodemailer.createTestAccount();
  return {
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  };
}

// --- Mock "CRM sync": no real Odoo call, just a simulated confirmation ----
async function syncToOdooCrm(lead: LeadPayload) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  console.log(`[CRM Sync] Lead successfully pushed to Odoo CRM: ${lead.name} <${lead.email}>`);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LeadPayload;

    // 1. فحص إذا كان الطلب قادم من الشات بوت
    if (body.type === "chat") {
      console.log(`[Chatbot] User Message: "${body.message}"`);
      
      // هنا بنعمل محاكاة للـ Logic والـ Workflow الموجود في مشروعك والتقرير
      console.log("[Chatbot Workflow] Classifying Intent... (HOT Lead detected)");
      console.log("[Chatbot Workflow] Calculating Lead Score... Score = 5");
      console.log("[CRM Sync] Simulating sync to Odoo CRM based on high lead score...");

      return NextResponse.json({ 
        success: true, 
        reply: "Thanks for reaching out! I've classified your request as a high priority. Our marketing team will contact you shortly." 
      });
    }

    // 2. كود معالجة الفورم التقليدي (يظل كما هو تماماً لضمان عمله)
    if (!body.name || !body.email) {
      return NextResponse.json(
        { success: false, message: "Name and email are required." },
        { status: 400 }
      );
    }

    console.log("[Lead Received via Form]", body);

    await sendNotificationEmail(body);
    await syncToOdooCrm(body);

    return NextResponse.json({ success: true, message: "Lead captured successfully." });
  } catch (err) {
    console.error("[Lead Error]", err);
    return NextResponse.json(
      { success: false, message: "Failed to process request." },
      { status: 500 }
    );
  }
}
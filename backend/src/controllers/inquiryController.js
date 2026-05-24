import { Inquiry } from "../models/Inquiry.js";
import { sendOwnerNotification } from "../services/notificationService.js";

export async function createInquiry(req, res) {
  const inquiry = await Inquiry.create(req.body);

  await sendOwnerNotification({
    subject: "New Inquiry - Shyam Enterprises",
    text: `Name: ${inquiry.name}\nPhone: ${inquiry.phone}\nRequirement: ${inquiry.requirement}`,
  });

  res.status(201).json(inquiry);
}

export async function getInquiries(req, res) {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  res.json(inquiries);
}

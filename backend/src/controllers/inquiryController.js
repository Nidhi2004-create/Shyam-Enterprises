import { Inquiry } from "../models/Inquiry.js";
import { sendOwnerNotification } from "../services/notificationService.js";

export async function createInquiry(req, res) {
  const inquiry = await Inquiry.create({
    ...req.body,
    userId: req.user?.id || null,
  });

  const itemsText = inquiry.items?.length
    ? `\nItems:\n${inquiry.items
        .map((item) => `- ${item.name} x${item.quantity} (INR ${item.unitPrice})`)
        .join("\n")}`
    : "";

  await sendOwnerNotification({
    subject: `${inquiry.inquiryType === "quote" ? "New Quote Request" : "New Inquiry"} - Shyam Enterprises`,
    text: `Name: ${inquiry.name}\nPhone: ${inquiry.phone}\nVehicle: ${inquiry.vehicleInfo || "N/A"}\nRequirement: ${inquiry.requirement}${itemsText}`,
  });

  res.status(201).json(inquiry);
}

export async function getInquiries(req, res) {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  res.json(inquiries);
}

export async function updateInquiryStatus(req, res) {
  const { status } = req.body;
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });
  res.json(inquiry);
}

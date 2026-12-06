import { PartRequest } from "../models/PartRequest.js";
import { sendOwnerNotification } from "../services/notificationService.js";

async function generateTrackingCode() {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const code = `SE-${Math.floor(1000 + Math.random() * 9000)}`;
    const existing = await PartRequest.exists({ trackingCode: code });
    if (!existing) return code;
  }
  return `SE-${Date.now().toString().slice(-5)}`;
}

function serializePublicRequest(doc) {
  return {
    _id: doc._id,
    trackingCode: doc.trackingCode,
    customerName: doc.customerName,
    vehicleType: doc.vehicleType,
    brand: doc.brand,
    partName: doc.partName,
    partNumber: doc.partNumber,
    quantity: doc.quantity,
    urgency: doc.urgency,
    status: doc.status,
    etaNote: doc.etaNote,
    quotedPrice: doc.quotedPrice,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export async function createPartRequest(req, res) {
  const trackingCode = await generateTrackingCode();
  const partRequest = await PartRequest.create({
    ...req.body,
    userId: req.user?.id || null,
    trackingCode,
  });

  await sendOwnerNotification({
    subject: `New Part Request (${trackingCode}) - Shyam Enterprises`,
    text: `Tracking: ${trackingCode}\nCustomer: ${partRequest.customerName} (${partRequest.phone})\nPart: ${partRequest.partName} (${partRequest.partNumber || "No Part #"})\nVehicle: ${partRequest.vehicleType} / ${partRequest.brand}\nQty: ${partRequest.quantity} | Urgency: ${partRequest.urgency}\nNotes: ${partRequest.notes}`,
  });

  res.status(201).json(serializePublicRequest(partRequest));
}

export async function trackPartRequests(req, res) {
  const { code, phone } = req.query;

  if (!code?.trim() && !phone?.trim()) {
    return res.status(400).json({ message: "Enter a tracking code or phone number." });
  }

  const filter = {};
  if (code?.trim()) {
    filter.trackingCode = code.trim().toUpperCase();
  } else if (phone?.trim()) {
    const digits = phone.trim().replace(/\s+/g, "");
    filter.phone = new RegExp(digits.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  }

  const results = await PartRequest.find(filter).sort({ createdAt: -1 }).limit(10);
  res.json(results.map(serializePublicRequest));
}

export async function getAdminPartRequests(req, res) {
  const requests = await PartRequest.find().sort({ createdAt: -1 });
  res.json(requests);
}

export async function updatePartRequest(req, res) {
  const { status, etaNote, quotedPrice } = req.body;
  const update = {};
  if (status !== undefined) update.status = status;
  if (etaNote !== undefined) update.etaNote = etaNote;
  if (quotedPrice !== undefined) {
    update.quotedPrice = quotedPrice === "" || quotedPrice === null ? null : Number(quotedPrice);
  }

  const partRequest = await PartRequest.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  });

  if (!partRequest) {
    return res.status(404).json({ message: "Part request not found" });
  }

  res.json(partRequest);
}

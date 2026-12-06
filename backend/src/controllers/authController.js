import { User } from "../models/User.js";
import { Inquiry } from "../models/Inquiry.js";
import { PartRequest } from "../models/PartRequest.js";
import {
  hashPassword,
  signCustomerToken,
  verifyPassword,
} from "../utils/authTokens.js";

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    phone: user.phone,
    email: user.email,
    workshopName: user.workshopName,
    role: user.role,
  };
}

export async function registerCustomer(req, res) {
  const { name, phone, email = "", workshopName = "", password } = req.body;

  if (!name?.trim() || !phone?.trim() || !password) {
    return res
      .status(400)
      .json({ message: "Name, phone number, and password are required." });
  }

  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters long." });
  }

  const normalizedPhone = phone.trim();
  const existing = await User.findOne({ phone: normalizedPhone });
  if (existing) {
    return res
      .status(409)
      .json({ message: "An account with this phone number already exists." });
  }

  const user = await User.create({
    name: name.trim(),
    phone: normalizedPhone,
    email: email.trim().toLowerCase(),
    workshopName: workshopName.trim(),
    passwordHash: hashPassword(password),
  });

  const token = signCustomerToken(user);
  res.status(201).json({ token, user: sanitizeUser(user) });
}

export async function loginCustomer(req, res) {
  const { identifier, password } = req.body;

  if (!identifier?.trim() || !password) {
    return res
      .status(400)
      .json({ message: "Phone/email and password are required." });
  }

  const value = identifier.trim();
  const user = await User.findOne({
    $or: [{ phone: value }, { email: value.toLowerCase() }],
  });

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ message: "Invalid phone/email or password." });
  }

  const token = signCustomerToken(user);
  res.json({ token, user: sanitizeUser(user) });
}

export async function getCustomerProfile(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "Account not found." });
  }

  const [inquiries, partRequests] = await Promise.all([
    Inquiry.find({
      $or: [{ userId: user._id }, { phone: user.phone }],
    })
      .sort({ createdAt: -1 })
      .limit(20),
    PartRequest.find({
      $or: [{ userId: user._id }, { phone: user.phone }],
    })
      .sort({ createdAt: -1 })
      .limit(20),
  ]);

  res.json({
    user: sanitizeUser(user),
    inquiries,
    partRequests,
  });
}

import { verifyCustomerToken } from "./utils/authTokens.js";

export function requireAdminAuth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
}

export function requireCustomerAuth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  const payload = verifyCustomerToken(token);

  if (!payload || payload.role !== "customer") {
    return res.status(401).json({ message: "Please sign in as a customer." });
  }

  req.user = payload;
  next();
}

export function optionalCustomerAuth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  const payload = verifyCustomerToken(token);
  if (payload && payload.role === "customer") {
    req.user = payload;
  }
  next();
}

export function asyncHandler(fn) {
  return function wrappedHandler(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

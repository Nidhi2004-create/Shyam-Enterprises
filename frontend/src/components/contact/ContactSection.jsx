import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  MessageSquare,
} from "lucide-react";
import { SHOP_INFO } from "../../constants/shopConfig";
import { buildWhatsAppUrl } from "../../utils/formatters";
import { api } from "../../api";

export default function ContactSection({
  customerUser,
  customerToken,
  onNotify,
}) {
  const [inquiry, setInquiry] = useState({
    name: "",
    phone: "",
    vehicleInfo: "",
    requirement: "",
  });
  const [chat, setChat] = useState({
    customerName: "",
    phone: "",
    message: "",
  });
  const [sendingInquiry, setSendingInquiry] = useState(false);
  const [sendingChat, setSendingChat] = useState(false);

  const effectiveName = inquiry.name || customerUser?.name || "";
  const effectivePhone = inquiry.phone || customerUser?.phone || "";
  const effectiveChatName = chat.customerName || customerUser?.name || "";
  const effectiveChatPhone = chat.phone || customerUser?.phone || "";

  async function handleInquirySubmit(e) {
    e.preventDefault();
    setSendingInquiry(true);
    try {
      await api.createInquiry(
        {
          ...inquiry,
          name: effectiveName,
          phone: effectivePhone,
          inquiryType: "general",
        },
        customerToken
      );
      setInquiry({ name: "", phone: "", vehicleInfo: "", requirement: "" });
      onNotify(
        "Inquiry submitted! Our counter team will call you back shortly.",
        "success"
      );
    } catch (error) {
      onNotify(error.message || "Could not send inquiry.", "error");
    } finally {
      setSendingInquiry(false);
    }
  }

  async function handleChatSubmit(e) {
    e.preventDefault();
    setSendingChat(true);
    try {
      await api.createChatMessage({
        ...chat,
        customerName: effectiveChatName,
        phone: effectiveChatPhone,
      });
      setChat((prev) => ({ ...prev, message: "" }));
      onNotify("Quick message sent to Shyam Enterprises desk.", "success");
    } catch (error) {
      onNotify(error.message || "Could not send message.", "error");
    } finally {
      setSendingChat(false);
    }
  }

  return (
    <section id="contact" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Counter &amp; Workshop Support
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Contact Shyam Enterprises
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Call directly for urgent breakdowns, send a structured workshop
            inquiry, or drop a quick desk message.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Shop Info Card */}
          <div className="lg:col-span-4 rounded-3xl bg-slate-900 text-white p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-extrabold">Shop &amp; Counter Info</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Walk-in pickup, transport dispatch &amp; wholesale support.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={`tel:${SHOP_INFO.phoneRaw}`}
                  className="flex items-start gap-3 text-slate-200 hover:text-amber-400 transition"
                >
                  <Phone className="h-4 w-4 text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="block text-xs text-slate-400">Phone</span>
                    <strong className="font-bold">
                      {SHOP_INFO.phoneDisplay}
                    </strong>
                  </div>
                </a>

                <a
                  href={`mailto:${SHOP_INFO.email}`}
                  className="flex items-start gap-3 text-slate-200 hover:text-amber-400 transition"
                >
                  <Mail className="h-4 w-4 text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="block text-xs text-slate-400">Email</span>
                    <strong className="font-bold">{SHOP_INFO.email}</strong>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-slate-200">
                  <MapPin className="h-4 w-4 text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="block text-xs text-slate-400">Address</span>
                    <span>{SHOP_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-200">
                  <Clock className="h-4 w-4 text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="block text-xs text-slate-400">
                      Working Hours
                    </span>
                    <span>{SHOP_INFO.hours}</span>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                "Hello Shyam Enterprises, I need assistance with motor parts."
              )}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 text-sm transition"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </div>

          {/* General Inquiry Form */}
          <form
            onSubmit={handleInquirySubmit}
            className="lg:col-span-4 rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Send className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Workshop Inquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    For pricing, fleet tie-ups &amp; bulk stock
                  </p>
                </div>
              </div>

              <input
                required
                placeholder="Your Name / Fleet Name *"
                value={effectiveName}
                onChange={(e) =>
                  setInquiry({ ...inquiry, name: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                required
                placeholder="Phone Number *"
                value={effectivePhone}
                onChange={(e) =>
                  setInquiry({ ...inquiry, phone: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                placeholder="Vehicle Model (optional)"
                value={inquiry.vehicleInfo}
                onChange={(e) =>
                  setInquiry({ ...inquiry, vehicleInfo: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <textarea
                required
                rows={3}
                placeholder="Describe parts required & quantities *"
                value={inquiry.requirement}
                onChange={(e) =>
                  setInquiry({ ...inquiry, requirement: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={sendingInquiry}
              className="w-full rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-60 text-white font-bold py-3 text-sm transition cursor-pointer"
            >
              {sendingInquiry ? "Sending..." : "Send Inquiry"}
            </button>
          </form>

          {/* Quick Desk Message */}
          <form
            onSubmit={handleChatSubmit}
            className="lg:col-span-4 rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Quick Desk Message
                  </h3>
                  <p className="text-xs text-slate-500">
                    Ask fast compatibility or price questions
                  </p>
                </div>
              </div>

              <input
                placeholder="Your Name"
                value={effectiveChatName}
                onChange={(e) =>
                  setChat({ ...chat, customerName: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                placeholder="Phone (optional)"
                value={effectiveChatPhone}
                onChange={(e) => setChat({ ...chat, phone: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <textarea
                required
                rows={4}
                placeholder="Type your question (e.g. Do you have TATA 3718 brake lining in stock?)"
                value={chat.message}
                onChange={(e) => setChat({ ...chat, message: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={sendingChat}
              className="w-full rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-60 text-white font-bold py-3 text-sm transition cursor-pointer"
            >
              {sendingChat ? "Sending..." : "Send Quick Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

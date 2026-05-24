export default function ContactSection({ inquiryInput, setInquiryInput, chatInput, setChatInput, chats, onInquirySubmit, onChatSubmit }) {
  return (
    <section id="contact" className="section container form-grid">
      <form onSubmit={onInquirySubmit} className="panel">
        <h3>Contact / Inquiry</h3>
        <input placeholder="Name" value={inquiryInput.name} onChange={(e) => setInquiryInput({ ...inquiryInput, name: e.target.value })} required />
        <input placeholder="Phone" value={inquiryInput.phone} onChange={(e) => setInquiryInput({ ...inquiryInput, phone: e.target.value })} required />
        <textarea placeholder="Product requirement" value={inquiryInput.requirement} onChange={(e) => setInquiryInput({ ...inquiryInput, requirement: e.target.value })} required />
        <button type="submit">Send Inquiry</button>
      </form>

      <form onSubmit={onChatSubmit} className="panel">
        <h3>Live Chat</h3>
        <input placeholder="Your name" value={chatInput.customerName} onChange={(e) => setChatInput({ ...chatInput, customerName: e.target.value })} />
        <input placeholder="Phone (optional)" value={chatInput.phone} onChange={(e) => setChatInput({ ...chatInput, phone: e.target.value })} />
        <textarea placeholder="Type your product query" value={chatInput.message} onChange={(e) => setChatInput({ ...chatInput, message: e.target.value })} required />
        <button type="submit">Send Message</button>
        <div className="chat-feed">
          {chats.slice(0, 6).map((msg) => (
            <p key={msg._id}><strong>{msg.customerName || "Guest"}:</strong> {msg.message}</p>
          ))}
        </div>
      </form>
    </section>
  );
}

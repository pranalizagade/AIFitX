import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!msg.trim()) return;

    const newChat = [...chat, { user: msg }];
    setChat(newChat);

    try {
      const res = await axios.post("http://127.0.0.1:5000/chat", {
        message: msg
      });

      setChat([...newChat, { bot: res.data.reply }]);
    } catch {
      setChat([...newChat, { bot: "Server error 😢" }]);
    }

    setMsg("");
  };

  return (
    <>
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-green-600 text-white px-5 py-3 rounded-full shadow-xl hover:scale-105 transition"
      >
        💬 Chat with AIFitX
      </button>

      {/* CHAT WINDOW */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-20 right-6 w-80 bg-white rounded-xl shadow-2xl flex flex-col"
        >
          <div className="p-3 bg-green-600 text-white font-semibold">
            AIFitX Assistant 🤖
          </div>

          <div className="p-3 h-64 overflow-y-auto text-sm">
            {chat.map((c, i) => (
              <div key={i} className="mb-2">
                {c.user && (
                  <div className="text-right text-blue-600">
                    {c.user}
                  </div>
                )}
                {c.bot && (
                  <div className="text-left text-green-600">
                    {c.bot}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex border-t">
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              className="flex-1 p-2 outline-none"
              placeholder="Ask about diet, fat loss..."
            />
            <button
              onClick={sendMessage}
              className="bg-green-600 text-white px-3"
            >
              ➤
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
}
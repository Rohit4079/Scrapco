import { useState, useRef, useEffect } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ArrowLeft, Send, Bot, User, Phone, Mail } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";

export function Chatbot({ onNavigate, onBack }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your Scrap-Kart AI assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickActions = [
    "Track my pickup",
    "Current scrap prices",
    "How to request pickup?",
    "Payment methods",
    "Refer a friend",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes("price") || message.includes("rate")) {
      return "Current scrap prices:\n• Paper: ₹12/kg\n• Plastic: ₹18/kg\n• Metal: ₹44/kg\n• E-waste: ₹25/kg\n\nPrices may vary based on quality and quantity. Would you like to see detailed prices?";
    } else if (message.includes("track") || message.includes("pickup")) {
      return "To track your pickup:\n1. Go to Home screen\n2. Click on 'Track Pickup'\n3. View real-time location of Feriwala\n\nYou can also check pickup status in the Payment section.";
    } else if (message.includes("request") || message.includes("schedule")) {
      return "To request a pickup:\n1. Click 'Request Pickup' on Home\n2. Select scrap type and quantity\n3. Choose date and time\n4. Confirm pickup\n\nA Feriwala will be assigned automatically!";
    } else if (message.includes("payment") || message.includes("pay")) {
      return "We accept multiple payment methods:\n• Cash on pickup\n• UPI/PhonePe/Google Pay\n• Bank transfer\n• Wallet\n\nPayment is made after scrap verification.";
    } else if (message.includes("refer") || message.includes("earn")) {
      return "Refer & Earn Program:\n• Share your unique code\n• Friend gets ₹100 off first pickup\n• You earn ₹100 bonus\n\nGo to Profile → Refer & Earn to get started!";
    } else if (message.includes("contact") || message.includes("support")) {
      return "You can reach our support team:\n📞 Call: 1800-SCRAP-KART\n✉️ Email: support@scrapkart.com\n💬 Live Chat: Available 9 AM - 9 PM\n\nOr raise a ticket for 24/7 support.";
    } else if (message.includes("hello") || message.includes("hi")) {
      return "Hello! How can I assist you today? You can ask me about:\n• Scrap prices\n• Pickup requests\n• Tracking orders\n• Payment methods\n• Referrals";
    } else if (message.includes("thank")) {
      return "You're welcome! Is there anything else I can help you with?";
    } else {
      return "I'm here to help! You can ask me about:\n• Scrap prices and rates\n• How to request/track pickups\n• Payment methods\n• Refer & Earn program\n• Contact support\n\nOr type your question directly!";
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        text: getBotResponse(inputText),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickAction = (action) => {
    setInputText(action);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-20">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-white hover:bg-indigo-700"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div className="flex items-center gap-3 flex-1">
            <div className="bg-white/20 p-2 rounded-full">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h1>AI Assistant</h1>
              <div className="flex items-center gap-1 text-indigo-100 text-sm">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                Online 24/7
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 bg-white border-b">
        <p className="text-sm text-slate-600 mb-2">Quick actions:</p>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction(action)}
              className="whitespace-nowrap border-indigo-300 text-indigo-700 hover:bg-indigo-50"
            >
              {action}
            </Button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {message.sender === "bot" && (
              <Avatar className="h-8 w-8 bg-indigo-100">
                <AvatarFallback>
                  <Bot className="h-5 w-5 text-indigo-600" />
                </AvatarFallback>
              </Avatar>
            )}
            <div
              className={`max-w-[75%] rounded-lg p-3 ${
                message.sender === "user"
                  ? "bg-indigo-600 text-white"
                  : "bg-white border border-slate-200 text-slate-800"
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.text}</p>
              <p
                className={`text-xs mt-1 ${
                  message.sender === "user"
                    ? "text-indigo-200"
                    : "text-slate-500"
                }`}
              >
                {message.timestamp.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            {message.sender === "user" && (
              <Avatar className="h-8 w-8 bg-slate-200">
                <AvatarFallback>
                  <User className="h-5 w-5 text-slate-600" />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 justify-start">
            <Avatar className="h-8 w-8 bg-indigo-100">
              <AvatarFallback>
                <Bot className="h-5 w-5 text-indigo-600" />
              </AvatarFallback>
            </Avatar>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Need Human Support */}
      <div className="p-4 bg-amber-50 border-t border-amber-200">
        <p className="text-sm text-amber-800 mb-2">
          <strong>Need human support?</strong>
        </p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1 border-amber-300">
            <Phone className="h-4 w-4 mr-2" />
            Call Support
          </Button>
          <Button size="sm" variant="outline" className="flex-1 border-amber-300">
            <Mail className="h-4 w-4 mr-2" />
            Raise Ticket
          </Button>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t sticky bottom-0">
        <div className="flex gap-2">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="bg-indigo-600 hover:bg-indigo-700"
            size="icon"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send, Loader2 } from "lucide-react";
import { useUser } from "@clerk/react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Chat() {
  const { user } = useUser();
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "I'm the chief mechanic. What do you want to know about hypercars?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
        credentials: "include"
      });

      if (!response.ok) throw new Error("Failed to fetch response");
      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        const text = decoder.decode(value);
        const lines = text.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6);
            if (!dataStr.trim()) continue;
            
            try {
              const data = JSON.parse(dataStr);
              if (data.error) {
                 console.error(data.error);
                 break;
              }
              if (data.done) break;
              
              if (data.content) {
                setMessages(prev => {
                  const newMsgs = [...prev];
                  newMsgs[newMsgs.length - 1].content += data.content;
                  return newMsgs;
                });
              }
            } catch (e) {
              console.error("Failed to parse SSE JSON", e);
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I hit a snag in the garage. Try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col p-4 md:p-6 h-[100dvh]">
      <div className="max-w-4xl mx-auto w-full flex flex-col h-full bg-card rounded-2xl border border-border overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-border bg-black/20 flex items-center justify-between z-10 shrink-0">
           <Link href="/app" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white font-tech transition-colors">
            <ArrowLeft className="w-4 h-4" /> Hub
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="font-bold uppercase tracking-widest text-blue-500 text-sm">AI Mechanic Online</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-4 ${
                msg.role === 'user' 
                  ? 'bg-primary text-primary-foreground ml-4 rounded-tr-sm' 
                  : 'bg-black/40 border border-white/10 text-white mr-4 rounded-tl-sm'
              }`}>
                {msg.role === 'assistant' && <div className="text-xs font-bold text-blue-400 mb-1 uppercase tracking-wider">Chief Mechanic</div>}
                <div className="whitespace-pre-wrap font-sans text-[15px] leading-relaxed">
                  {msg.content}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="bg-black/40 border border-white/10 rounded-2xl rounded-tl-sm p-4">
                  <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
               </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-black/20 shrink-0">
          <div className="flex gap-2">
            <Input 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about top speeds, downforce, engines..."
              className="flex-1 bg-black/40 border-white/10 h-12 text-lg focus-visible:ring-blue-500"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !input.trim()} size="icon" className="h-12 w-12 bg-blue-600 hover:bg-blue-500 text-white rounded-xl">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

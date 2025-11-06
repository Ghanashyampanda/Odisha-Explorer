
'use client';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, Send, X } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { streamChat } from '@/ai/flows/stream-chat-flow';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useToast } from '@/hooks/use-toast';
import React from 'react';
import { JagaEyeIcon } from './logo';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
};

export function ChatWidget() {
  const [isClient, setIsClient] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'initial',
          text: "Welcome to Odisha Explorer! What can I help you discover today?",
          sender: 'bot'
        }
      ]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    // Scroll to the bottom when messages change
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
  
    const userMessage: Message = { id: Date.now().toString(), text: input, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
  
    try {
      const botMessageId = Date.now().toString() + '-bot';
      // Add a placeholder for the bot's response
      setMessages((prev) => [...prev, { id: botMessageId, text: '', sender: 'bot' }]);
  
      const stream = await streamChat({ query: input });
      for await (const chunk of stream) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId ? { ...msg, text: msg.text + chunk } : msg
          )
        );
      }
  
    } catch (error) {
        console.error('Chat error:', error);
        toast({
            title: "Uh oh! Something went wrong.",
            description: "There was a problem with the AI chat service. Please try again later.",
            variant: "destructive",
        });
        const errorMessage: Message = { id: Date.now().toString() + '-err', text: "Sorry, I'm having a little trouble connecting. Please try again in a moment.", sender: 'bot' };
         // Remove the placeholder before adding the error
        setMessages((prev) => [...prev.filter(m => m.id !== (Date.now().toString() + '-bot')), errorMessage]);
  
    } finally {
        setIsLoading(false);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-20 right-4 md:bottom-6 md:right-6 h-16 w-16 rounded-full shadow-lg z-[101] bg-primary hover:bg-primary/90 text-primary-foreground transition-transform hover:scale-110"
        >
          {isOpen ? <X className="h-7 w-7" /> : <MessageCircle className="h-8 w-8" />}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        className="w-[300px] sm:w-[400px] h-[500px] flex flex-col p-0 rounded-xl shadow-2xl mr-2 mb-2"
        sideOffset={15}
      >
        <div className="flex items-center p-4 bg-card border-b">
            <JagaEyeIcon className="h-8 w-8 mr-3"/>
            <div >
                <h3 className="font-semibold font-headline text-lg">Ask Jaga Bot</h3>
                <p className="text-xs text-muted-foreground">Your AI Guide to Odisha</p>
            </div>
        </div>
        <ScrollArea className="flex-1 p-4 bg-background/50" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={cn('flex items-end gap-2', msg.sender === 'user' ? 'justify-end' : 'justify-start')}>
                 {msg.sender === 'bot' && (
                    <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/20 p-1">
                            <JagaEyeIcon className="h-6 w-6" />
                        </AvatarFallback>
                    </Avatar>
                 )}
                <div
                  className={cn(
                    'max-w-[80%] rounded-lg px-3 py-2 text-sm shadow-sm',
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card'
                  )}
                >
                  <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }} />
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length-1]?.sender === 'user' && (
                 <div className={cn('flex items-end gap-2', 'justify-start')}>
                    <Avatar className="h-8 w-8">
                         <AvatarFallback className="bg-primary/20 p-1">
                           <JagaEyeIcon className="h-6 w-6" />
                        </AvatarFallback>
                    </Avatar>
                    <div className={cn('max-w-[80%] rounded-lg px-3 py-2 text-sm', 'bg-card')}>
                       <div className="flex items-center space-x-1">
                          <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                          <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                          <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse"></span>
                       </div>
                    </div>
                 </div>
            )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t bg-card">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about temples, food..."
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </PopoverContent>
    </Popover>
  );
}

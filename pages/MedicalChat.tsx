
import React, { useState, useRef, useEffect } from 'react';
import { getMedicalTranslation } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Stethoscope, Loader2, Camera, X, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const MedicalChat: React.FC = () => {
  const { t, currentLanguage } = useTheme();
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  // Initialize greeting on mount or lang change
  useEffect(() => {
    setMessages([{
        id: '1',
        role: 'model',
        text: t('medical.intro').replace('[LANG]', currentLanguage?.label || 'English') + '\n\n你好，我是您的医疗翻译助手。',
        timestamp: Date.now()
    }]);
  }, [currentLanguage]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState<string | null>(null); // base64 without prefix
  
  const endRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const scrollToBottom = () => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isCameraOpen, currentImage]);

  // Clean up stream on unmount
  useEffect(() => {
    return () => {
        stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' } 
        });
        streamRef.current = stream;
        setIsCameraOpen(true);
        // Small delay to ensure video element is rendered
        setTimeout(() => {
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play();
            }
        }, 100);
    } catch (err) {
        console.error("Camera access denied", err);
        alert("Unable to access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        
        // Set canvas size to match video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            // Get base64 string
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            // Remove prefix for API
            setCurrentImage(dataUrl.split(',')[1]);
            stopCamera();
        }
    }
  };

  const handleSend = async () => {
    if (!input.trim() && !currentImage) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      image: currentImage || undefined,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    const textToSend = input;
    const imageToSend = currentImage;

    // Reset inputs
    setInput('');
    setCurrentImage(null);
    setLoading(true);

    const history = messages.map(m => `${m.role}: ${m.text}`).join('\n');

    try {
      const responseText = await getMedicalTranslation(textToSend, history, currentLanguage?.label || 'English', imageToSend || undefined);
      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-60px)] bg-gray-50 relative">
      
      {/* Camera Overlay */}
      {isCameraOpen && (
        <div className="absolute inset-0 z-50 bg-black flex flex-col">
            <div className="flex-1 relative flex items-center justify-center overflow-hidden">
                <video 
                    ref={videoRef} 
                    className="absolute w-full h-full object-cover" 
                    playsInline 
                    muted 
                    autoPlay
                />
                <canvas ref={canvasRef} className="hidden" />
            </div>
            <div className="h-32 bg-black flex items-center justify-around px-8 pb-safe">
                <button 
                    onClick={stopCamera} 
                    className="p-4 rounded-full bg-gray-800 text-white"
                >
                    <X size={24} />
                </button>
                <button 
                    onClick={capturePhoto} 
                    className="p-1 rounded-full border-4 border-white"
                >
                    <div className="w-16 h-16 bg-white rounded-full"></div>
                </button>
                <div className="w-14"></div> {/* Spacer for layout balance */}
            </div>
        </div>
      )}

      {/* Header */}
      <div className="p-4 bg-white border-b border-gray-200 shadow-sm z-10">
        <h2 className="font-bold text-lg text-primary flex items-center gap-2">
            <Stethoscope size={20} />
            {t('medical.title')}
        </h2>
        <p className="text-xs text-gray-400 pl-7">看病翻译助手</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl shadow-sm text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary text-white rounded-br-none'
                  : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
              }`}
            >
              {msg.image && (
                <div className="mb-2 rounded-lg overflow-hidden">
                    <img src={`data:image/jpeg;base64,${msg.image}`} alt="User upload" className="max-h-48 object-cover w-full" />
                </div>
              )}
              <div className="whitespace-pre-wrap">{msg.text}</div>
            </div>
          </div>
        ))}
        {loading && (
           <div className="flex justify-start">
             <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-gray-100">
                <Loader2 className="animate-spin text-primary" size={20} />
             </div>
           </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-200 pb-24">
        
        {/* Image Preview */}
        {currentImage && (
            <div className="mb-3 flex items-start">
                <div className="relative inline-block">
                    <img 
                        src={`data:image/jpeg;base64,${currentImage}`} 
                        alt="Preview" 
                        className="h-20 w-20 object-cover rounded-xl border border-gray-200 shadow-sm"
                    />
                    <button 
                        onClick={() => setCurrentImage(null)}
                        className="absolute -top-2 -right-2 bg-gray-900 text-white rounded-full p-1 shadow-md"
                    >
                        <X size={12} />
                    </button>
                </div>
            </div>
        )}

        <div className="flex gap-2 items-end">
          <button 
            onClick={startCamera}
            className="p-3 mb-[2px] rounded-full bg-gray-100 text-gray-500 hover:bg-blue-50 hover:text-primary transition-colors"
          >
            <Camera size={20} />
          </button>
          
          <div className="flex-1 bg-gray-100 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-primary focus-within:bg-white transition-all border border-transparent focus-within:border-blue-100">
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                    }
                }}
                placeholder={t('medical.placeholder')}
                className="w-full bg-transparent border-none outline-none resize-none text-sm max-h-24 py-1"
                rows={1}
                style={{ minHeight: '1.5rem' }}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={loading || (!input.trim() && !currentImage)}
            className="p-3 mb-[2px] rounded-full bg-primary text-white hover:bg-blue-700 disabled:opacity-50 disabled:bg-gray-300 transition-colors shadow-sm"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

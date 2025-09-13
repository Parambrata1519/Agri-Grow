import React, { useState } from 'react';
import { useMutation } from 'react-query';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  MessageCircle, 
  Send, 
  Mic, 
  MicOff, 
  Volume2,
  Bot,
  User
} from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const Chatbot = () => {
  const { t, language } = useLanguage();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const sendMessage = useMutation(async (data) => {
    const response = await axios.post('/api/chatbot', data);
    return response.data;
  }, {
    onSuccess: (data) => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        type: 'bot',
        message: data.data.response,
        timestamp: new Date().toISOString()
      }]);
    },
    onError: (error) => {
      toast.error('Failed to send message');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: message.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    sendMessage.mutate({
      message: message.trim(),
      language: language,
      farmer_id: 'demo_farmer'
    });
    setMessage('');
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      toast.error('Voice input not supported in this browser');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setIsRecording(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessage(transcript);
      setIsListening(false);
      setIsRecording(false);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      setIsRecording(false);
      toast.error('Voice recognition failed');
    };

    recognition.onend = () => {
      setIsListening(false);
      setIsRecording(false);
    };

    recognition.start();
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
            {t('chatbot')}
          </h1>
          <p className="text-lg text-gray-600">
            AI-powered agricultural assistant in Hindi and English
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg h-96 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 bg-green-50 rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 hindi-text">
                  AgroAI सहायक
                </h3>
                <p className="text-sm text-gray-600">
                  AI Assistant for Agriculture
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                <MessageCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="hindi-text">नमस्ते! मैं आपकी कैसे मदद कर सकता हूं?</p>
                <p>Hello! How can I help you today?</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      msg.type === 'user'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {msg.type === 'bot' && (
                        <Bot className="w-4 h-4 mt-1 flex-shrink-0" />
                      )}
                      {msg.type === 'user' && (
                        <User className="w-4 h-4 mt-1 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm hindi-text">{msg.message}</p>
                        {msg.type === 'bot' && (
                          <button
                            onClick={() => speakText(msg.message)}
                            className="mt-1 text-xs text-gray-500 hover:text-gray-700 flex items-center space-x-1"
                          >
                            <Volume2 className="w-3 h-3" />
                            <span>Speak</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
            
            {sendMessage.isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <div className="p-4 border-t border-gray-200">
            <form onSubmit={handleSubmit} className="flex space-x-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t('typeMessage')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  disabled={sendMessage.isLoading}
                />
              </div>
              
              <button
                type="button"
                onClick={handleVoiceInput}
                disabled={isRecording || sendMessage.isLoading}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  isRecording
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title={t('voiceInput')}
              >
                {isRecording ? (
                  <MicOff className="w-5 h-5" />
                ) : (
                  <Mic className="w-5 h-5" />
                )}
              </button>
              
              <button
                type="submit"
                disabled={!message.trim() || sendMessage.isLoading}
                className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                title={t('send')}
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
            
            {isListening && (
              <div className="mt-2 text-center">
                <div className="inline-flex items-center space-x-2 text-red-600">
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">{t('listening')}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-3 hindi-text">
              आप क्या पूछ सकते हैं / What you can ask
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hindi-text">• फसल की खेती के बारे में सलाह</li>
              <li>• Crop cultivation advice</li>
              <li className="hindi-text">• रोग और कीट प्रबंधन</li>
              <li>• Disease and pest management</li>
              <li className="hindi-text">• मौसम की जानकारी</li>
              <li>• Weather information</li>
              <li className="hindi-text">• बाजार की कीमतें</li>
              <li>• Market prices</li>
            </ul>
          </div>
          
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-3 hindi-text">
              भाषा / Language
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Currently supporting Hindi and English. More local languages coming soon!
            </p>
            <div className="flex space-x-2">
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                Hindi
              </span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                English
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                Nagpuri (Coming Soon)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;

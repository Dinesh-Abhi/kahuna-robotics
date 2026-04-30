import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, User, Bell, Paperclip, File, Download, Trash2 } from 'lucide-react';

const Chat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [studentName, setStudentName] = useState('');
    const [isNameSet, setIsNameSet] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const socketRef = useRef(null);
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        // Load name from localStorage
        const savedName = localStorage.getItem('chat_student_name');
        if (savedName) {
            setStudentName(savedName);
            setIsNameSet(true);
        }

        // Check for admin privileges via query parameter
        const params = new URLSearchParams(window.location.search);
        if (params.get('role') === 'teacher') {
            setIsAdmin(true);
        }

        // Connect to WebSocket
        socketRef.current = new WebSocket('ws://localhost:8085');

        socketRef.current.onmessage = (event) => {
            const response = JSON.parse(event.data);
            
            if (response.type === 'history') {
                setMessages(response.data);
            } else if (response.type === 'clear') {
                setMessages([]);
            } else {
                setMessages((prev) => [...prev, response]);
                
                // Increment unread count if chat is closed
                if (!isOpen) {
                    setUnreadCount((prev) => prev + 1);
                }
            }
        };

        return () => {
            if (socketRef.current) {
                socketRef.current.close();
            }
        };
    }, [isOpen]);

    useEffect(() => {
        // Clear unread count when chat is opened
        if (isOpen) {
            setUnreadCount(0);
        }
        // Scroll to bottom
        scrollToBottom();
    }, [isOpen, messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputMessage.trim()) return;

        const displayName = isAdmin ? `${studentName}(Teacher)` : studentName;

        const messageData = {
            id: Date.now(),
            sender: displayName,
            text: inputMessage,
            type: 'text',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
            socketRef.current.send(JSON.stringify(messageData));
            setInputMessage('');
        }
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            alert('File size too large (max 5MB)');
            return;
        }

        const displayName = isAdmin ? `${studentName}(Teacher)` : studentName;

        setIsUploading(true);
        const reader = new FileReader();
        reader.onload = () => {
            const messageData = {
                id: Date.now(),
                sender: displayName,
                fileName: file.name,
                fileType: file.type,
                fileData: reader.result,
                type: 'file',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
                socketRef.current.send(JSON.stringify(messageData));
            }
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        };
        reader.readAsDataURL(file);
    };

    const handleDownload = (fileName, fileData) => {
        const link = document.createElement('a');
        link.href = fileData;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleClearChat = () => {
        if (window.confirm('Are you sure you want to clear all chat history for everyone?')) {
            if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
                socketRef.current.send(JSON.stringify({ type: 'clear' }));
            }
        }
    };

    const handleSetName = (e) => {
        e.preventDefault();
        if (!studentName.trim()) return;
        localStorage.setItem('chat_student_name', studentName);
        setIsNameSet(true);
    };

    return (
        <div className="chat-container">
            {!isOpen && unreadCount > 0 && (
                <div className="unread-badge">
                    <Bell size={16} />
                    <span>{unreadCount}</span>
                </div>
            )}

            <button 
                className={`chat-toggle ${isOpen ? 'open' : ''}`} 
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </button>

            <div className={`chat-box ${isOpen ? 'visible' : ''}`}>
                <div className="chat-header">
                    <h3>Live Class Discussion</h3>
                    {isNameSet && isAdmin && (
                        <button className="clear-chat-btn" onClick={handleClearChat} title="Clear All History">
                            <Trash2 size={18} />
                        </button>
                    )}
                </div>

                {!isNameSet ? (
                    <div className="name-setup">
                        <User size={48} className="user-icon" />
                        <p>Enter your name to join the chat</p>
                        <form onSubmit={handleSetName}>
                            <input
                                type="text"
                                placeholder="Your Name"
                                value={studentName}
                                onChange={(e) => setStudentName(e.target.value)}
                                required
                            />
                            <button type="submit">Join Chat</button>
                        </form>
                    </div>
                ) : (
                    <>
                        <div className="chat-messages">
                            {messages.length === 0 ? (
                                <div className="empty-chat">
                                    <p>No messages yet. Say hello!</p>
                                </div>
                            ) : (
                                messages.map((msg) => (
                                    <div 
                                        key={msg.id} 
                                        className={`message ${(msg.sender === studentName || msg.sender === `${studentName}(Teacher)`) ? 'own-message' : ''} ${msg.sender.includes('(Teacher)') ? 'teacher-message' : 'student-message'}`}
                                    >
                                        <div className="message-sender">{msg.sender}</div>
                                        <div className="message-bubble">
                                            {msg.type === 'file' ? (
                                                <div className="file-message">
                                                    <div className="file-info">
                                                        <File size={20} />
                                                        <span className="file-name">{msg.fileName}</span>
                                                    </div>
                                                    <button 
                                                        className="download-file-btn"
                                                        onClick={() => handleDownload(msg.fileName, msg.fileData)}
                                                    >
                                                        <Download size={16} />
                                                    </button>
                                                </div>
                                            ) : (
                                                msg.text
                                            )}
                                            <span className="message-time">{msg.timestamp}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <form className="chat-input" onSubmit={handleSendMessage}>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                style={{ display: 'none' }}
                            />
                            <button 
                                type="button" 
                                className="attach-btn"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUploading}
                            >
                                <Paperclip size={18} />
                            </button>
                            <input
                                type="text"
                                placeholder="Type a message..."
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                            />
                            <button type="submit" disabled={!inputMessage.trim() || isUploading}>
                                <Send size={18} />
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default Chat;

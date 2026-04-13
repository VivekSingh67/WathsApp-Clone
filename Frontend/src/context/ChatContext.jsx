import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import axios from 'axios';
import io from 'socket.io-client';

const ENDPOINT = "http://localhost:5000"; // Assuming backend is on port 5000

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const userInfo = localStorage.getItem('wa_user');
    return userInfo ? JSON.parse(userInfo) : null;
  });

  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState({});
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false, title: '', message: '', onConfirm: null,
  });

  const [unreadCounts, setUnreadCounts] = useState({});
  const [statuses, setStatuses] = useState([]);

  // Refs for stable variables
  const socketRef = useRef(null);
  const selectedChatCompareRef = useRef(null);
  const iceCandidatesQueue = useRef([]);
  const localStreamRef = useRef(null);

  // Call States
  const [callStatus, setCallStatus] = useState('idle'); // idle, ringing, incoming, connected
  const [stream, setStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [caller, setCaller] = useState(null);
  const [callerSignal, setCallerSignal] = useState(null);
  const [isVideoCall, setIsVideoCall] = useState(false);
  const peerConnection = useRef(null);
  const [callHistory, setCallHistory] = useState([]);
  const callStartTimeRef = useRef(null);

  useEffect(() => {
    if (user) {
      socketRef.current = io(ENDPOINT);
      socketRef.current.emit('setup', user);
      socketRef.current.on('connected', () => setSocketConnected(true));
      socketRef.current.on('typing', () => setIsTyping(true));
      socketRef.current.on('stop typing', () => setIsTyping(false));
    }
    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [user]);

  // Fetch all chats for the logged in user
  const fetchChats = async () => {
    if (!user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/chats', config);
      
      // Transform incoming backend chat model to frontend expected model
      const mappedChats = data.map(chat => {
        const otherUser = chat.isGroupChat ? null : chat.users.find(u => u._id !== user._id);
        const defaultAvatar = 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg';
        const userAvatar = otherUser?.pic === defaultAvatar || !otherUser?.pic 
            ? `https://ui-avatars.com/api/?name=${encodeURIComponent(otherUser?.name || 'Contact')}&background=00a884&color=fff`
            : otherUser?.pic;
            
        return {
          id: chat._id,
          name: chat.isGroupChat ? chat.chatName : otherUser?.name,
          avatar: chat.isGroupChat ? 'https://cdn-icons-png.flaticon.com/512/615/615075.png' : userAvatar,
          lastMessage: chat.latestMessage ? chat.latestMessage.content : '',
          time: chat.latestMessage ? new Date(chat.latestMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
          unreadCount: unreadCounts[chat._id] || 0,
          isGroupChat: chat.isGroupChat,
          users: chat.users
        };
      });
      setChats(mappedChats);
    } catch (error) {
      console.log('Failed to fetch chats');
    }
  };

  useEffect(() => {
    fetchChats();
    // eslint-disable-next-line
  }, [user, unreadCounts]);

  // Fetch messages when a chat is selected
  const fetchMessages = async (chatId) => {
    if (!chatId || !user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get(`/api/messages/${chatId}`, config);
      
      const mappedMsgs = data.map(m => ({
        id: m._id,
        sender: m.sender._id === user._id ? 'me' : m.sender.name,
        text: m.content,
        time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read',
        type: 'text',
        edited: m.edited || false
      }));
      setMessages(prev => ({ ...prev, [chatId]: mappedMsgs }));
      socketRef.current.emit('join chat', chatId);
      
      // Clear unread count when opening
      setUnreadCounts(prev => ({...prev, [chatId]: 0}));
      
      const openedChat = chats.find(c => c.id === chatId);
      if (openedChat && socketRef.current) {
         socketRef.current.emit('mark as read', { chatId: chatId, users: openedChat.users });
      }
    } catch (error) {
      console.log('Failed to load messages');
    }
  };

  useEffect(() => {
    if (selectedChatId) {
      const chat = chats.find(c => c.id === selectedChatId);
      setSelectedChat(chat);
      fetchMessages(selectedChatId);
      selectedChatCompareRef.current = selectedChatId;
    } else {
      selectedChatCompareRef.current = null;
    }
  }, [selectedChatId]);

  useEffect(() => {
    if (!socketRef.current) return;
    const socket = socketRef.current;
    
    // Cleanup previous listener to avoid duplicates
    socket.off('message received');
    socket.off('messages read');
    socket.off('incoming call');
    socket.off('call accepted');
    socket.off('ice candidate');
    socket.off('call ended');
    socket.off('message edited');
    socket.off('message deleted');
    
    socket.on('messages read', (readChatId) => {
      setMessages((prev) => {
        const chatMsgs = prev[readChatId] || [];
        const updatedMsgs = chatMsgs.map(m => m.status !== 'read' ? {...m, status: 'read'} : m);
        return { ...prev, [readChatId]: updatedMsgs };
      });
    });

    socket.on('message received', (newMessageReceived) => {
      const chatID = newMessageReceived.chat._id;
      
      const mappedMsg = {
        id: newMessageReceived._id,
        sender: newMessageReceived.sender.name,
        text: newMessageReceived.content,
        time: new Date(newMessageReceived.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read',
        type: 'text',
        edited: newMessageReceived.edited || false
      };

      setMessages((prev) => ({
        ...prev,
        [chatID]: [...(prev[chatID] || []), mappedMsg]
      }));

      if (!selectedChatCompareRef.current || selectedChatCompareRef.current !== chatID) {
        // Increment unread count if the chat is not actively opened
        setUnreadCounts(prev => ({...prev, [chatID]: (prev[chatID] || 0) + 1}));
      } else {
        // We are currently in the chat so refresh the chats list only to show latest text
        fetchChats();
        // Emit mark as read immediately since we are seeing it live
        socketRef.current.emit('mark as read', { chatId: chatID, users: newMessageReceived.chat.users });
      }
    });

    // --- Call Signaling Handlers ---
    socket.on('incoming call', ({ signal, from, name, isVideo, callerId }) => {
      setCallStatus('incoming');
      // Store full caller info - callerId is the MongoDB _id of the caller
      setCaller({ id: callerId || from, name, socketId: from });
      setCallerSignal(signal);
      setIsVideoCall(isVideo);
    });

    socket.on('call accepted', (signal) => {
      setCallStatus('connected');
      callStartTimeRef.current = Date.now();
      if (peerConnection.current) {
        peerConnection.current.setRemoteDescription(new RTCSessionDescription(signal)).then(() => {
           // Add queued candidates
           while(iceCandidatesQueue.current.length > 0) {
             const cand = iceCandidatesQueue.current.shift();
             peerConnection.current.addIceCandidate(new RTCIceCandidate(cand));
           }
        }).catch(err => console.error("Error setting remote description:", err));
      }
    });

    socket.on('ice candidate', (candidate) => {
      if (peerConnection.current && peerConnection.current.remoteDescription) {
        peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate));
      } else {
        iceCandidatesQueue.current.push(candidate);
      }
    });

    socket.on('call ended', () => {
      // The other party ended the call - log it on our side too
      // We need to use a ref to access current state
      handleRemoteCallEnded();
    });

    socket.on('message edited', (updatedMsg) => {
      const chatId = updatedMsg.chat._id;
      setMessages((prev) => {
        const chatMsgs = prev[chatId] || [];
        return {
          ...prev,
          [chatId]: chatMsgs.map(m => m.id === updatedMsg._id ? {
            ...m,
            text: updatedMsg.content,
            edited: true
          } : m)
        };
      });
    });

    socket.on('message deleted', ({ chatId, messageId }) => {
      setMessages((prev) => {
        const chatMsgs = prev[chatId] || [];
        return {
          ...prev,
          [chatId]: chatMsgs.filter(m => m.id !== messageId)
        };
      });
    });

  }, [socketConnected]); // Re-bind when connection status changes or socket is ready

  useEffect(() => {
    if (user) {
      fetchCallHistory();
      fetchStatuses();
    }
  }, [user]);

  const fetchStatuses = async () => {
    if (!user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/status', config);
      
      // Group by user id
      const grouped = {};
      
      // Always initialize my status
      grouped[user._id] = {
        id: user._id,
        name: 'My Status',
        avatar: user.pic,
        time: 'Tap to add status update',
        isMe: true,
        media: []
      };

      data.forEach(status => {
        const uId = status.user._id;
        if (!grouped[uId]) {
          grouped[uId] = {
            id: uId,
            name: status.user.name,
            avatar: status.user.pic || `https://ui-avatars.com/api/?name=${encodeURIComponent(status.user.name)}&background=00a884&color=fff`,
            time: new Date(status.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMe: false,
            media: []
          };
        } else if (uId === user._id) {
            // Update time for my status if I have ones
            grouped[uId].time = new Date(status.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
        
        grouped[uId].media.push({
           id: status._id,
           url: status.content,
           type: status.type,
           createdAt: status.createdAt
        });
      });
      
      const statusArr = Object.values(grouped).sort((a,b) => {
        // Me first
        if (a.isMe) return -1;
        if (b.isMe) return 1;
        return 0;
      });
      setStatuses(statusArr);
    } catch (error) {
      console.log('Failed to load statuses', error);
    }
  };

  const uploadStatus = async (content, type = 'text') => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('/api/status', { content, type }, config);
      fetchStatuses();
    } catch (error) {
       console.log('Failed to post status', error);
    }
  };

  const deleteStatusItem = async (statusId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`/api/status/${statusId}`, config);
      fetchStatuses();
    } catch (error) {
      console.log('Failed to delete status', error);
    }
  };

  const fetchCallHistory = async () => {
    if (!user) return;
    try {
      console.log('Fetching call history...');
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/calls', config);
      
      const mappedCalls = data.map(call => {
        const iAmTheCaller = call.caller?._id === user._id;
        const otherUser = iAmTheCaller ? call.receiver : call.caller;
        if (!otherUser) return null;

        return {
          id: call._id,
          name: otherUser.name || 'Unknown',
          avatar: otherUser.pic || `https://ui-avatars.com/api/?name=${encodeURIComponent(otherUser.name || 'U')}&background=00a884&color=fff`,
          time: new Date(call.createdAt).toLocaleString([], { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' }),
          type: call.type,
          incoming: !iAmTheCaller,            // true if I received this call
          missed: call.status === 'missed' || call.status === 'declined',
          duration: call.duration
        };
      }).filter(Boolean);
      setCallHistory(mappedCalls);
      console.log('Call history updated:', mappedCalls.length, 'records');
    } catch (error) {
       console.error('Error fetching call history:', error);
    }
  };

  // Log a call to the database
  // Always pass the actual initiator as callerId (the person who started the WebRTC call)
  // and the actual receiver as receiverId.
  // This ensures one record per call, visible to both parties.
  const logCall = async (callerId, receiverId, type, status, duration = 0) => {
    if (!user || !callerId || !receiverId) return;
    try {
      console.log(`Logging call: type=${type}, status=${status}, duration=${duration}s`);
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      // Pass explicit caller so backend stores the true initiator
      await axios.post('/api/calls', { caller: callerId, receiver: receiverId, type, status, duration }, config);
    } catch (error) {
      console.error('Error logging call:', error);
    }
  };

  // Refs to access current state inside stale socket callbacks
  const callStatusRef = useRef('idle');
  const callerRef = useRef(null);
  const isVideoCallRef = useRef(false);

  // Keep refs in sync
  useEffect(() => { callStatusRef.current = callStatus; }, [callStatus]);
  useEffect(() => { callerRef.current = caller; }, [caller]);
  useEffect(() => { isVideoCallRef.current = isVideoCall; }, [isVideoCall]);

  const handleRemoteCallEnded = useCallback(() => {
    const currentCaller = callerRef.current;  // caller = the person who initiated the WebRTC call
    const currentStatus = callStatusRef.current;
    const currentIsVideo = isVideoCallRef.current;
    const myUserId = user?._id;

    if (currentCaller && myUserId) {
      const callType = currentIsVideo ? 'video' : 'audio';

      if (currentStatus === 'incoming') {
        // The caller hung up before we answered — this is a missed call for us.
        // Log: caller = the person who called us (currentCaller.id), receiver = us.
        // The caller already logged this as 'missed' on their side — so we SKIP logging
        // to avoid duplicate records. The single record from the caller is returned by
        // the GET /api/calls query (which fetches where caller OR receiver = user._id).
      } else if (currentStatus === 'connected' && callStartTimeRef.current) {
        // Call was active and the OTHER party ended it.
        // The caller side already logged this call in endCall — we just refresh.
      }
    }

    resetCall();
    // Refresh after a short delay so the caller's DB write finishes first
    setTimeout(() => fetchCallHistory(), 800);
  }, [user]);

  const resetCall = () => {
    console.log('Resetting call and stopping tracks...');
    if (peerConnection.current) {
      peerConnection.current.close();
      peerConnection.current = null;
    }
    
    // Stop local tracks using Ref for the most current stream
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => {
        console.log('Stopping track:', track.kind);
        track.stop();
      });
      localStreamRef.current = null;
    }

    setStream(null);
    setRemoteStream(null);
    setCallStatus('idle');
    setCaller(null);
    setCallerSignal(null);
    iceCandidatesQueue.current = [];
    callStartTimeRef.current = null;
  };

  const createPeer = (targetUserId, streamToUse) => {
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });

    pc.onicecandidate = (event) => {
      if (event.candidate && socketRef.current) {
        socketRef.current.emit('ice candidate', { to: targetUserId, candidate: event.candidate });
      }
    };

    pc.ontrack = (event) => {
      console.log('Remote track received:', event.streams[0]);
      setRemoteStream(event.streams[0]);
    };

    if (streamToUse) {
      streamToUse.getTracks().forEach(track => {
        console.log('Adding track to PC:', track.kind);
        pc.addTrack(track, streamToUse);
      });
    }

    peerConnection.current = pc;
    return pc;
  };

  const startCall = async (targetUserId, video = false) => {
    try {
      console.log(`Requesting media: video=${video}`);
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video, audio: true });
      localStreamRef.current = mediaStream;
      setStream(mediaStream);
      setIsVideoCall(video);
      setCallStatus('ringing');
      
      const targetUser = chats.find(c => c.id === targetUserId || c.users.some(u => u._id === targetUserId));
      setCaller({ id: targetUserId, name: targetUser?.name || 'Contact', avatar: targetUser?.avatar });

      const pc = createPeer(targetUserId, mediaStream);
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      socketRef.current.emit('call user', {
        userToCall: targetUserId,
        signalData: offer,
        from: user._id,
        name: user.name,
        isVideo: video
      });
    } catch (err) {
      console.error('Failed to get media stream', err);
      alert('Could not access camera/microphone. Please ensure you are using HTTPS and have granted permissions.');
    }
  };

  const answerCall = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: isVideoCall, audio: true });
      localStreamRef.current = mediaStream;
      setStream(mediaStream);
      setCallStatus('connected');
      callStartTimeRef.current = Date.now(); // Start timer on receiver side too

      const pc = createPeer(caller.id, mediaStream);
      await pc.setRemoteDescription(new RTCSessionDescription(callerSignal));
      
      // Add queued candidates if any
      while(iceCandidatesQueue.current.length > 0) {
        const cand = iceCandidatesQueue.current.shift();
        pc.addIceCandidate(new RTCIceCandidate(cand));
      }

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      socketRef.current.emit('answer call', { signal: answer, to: caller.id });
    } catch (err) {
      console.error('Failed to answer call', err);
    }
  };

  const endCall = () => {
    const currentCaller = callerRef.current;
    const currentStatus = callStatusRef.current;
    const currentIsVideo = isVideoCallRef.current;
    const callType = currentIsVideo ? 'video' : 'audio';

    if (currentCaller) {
      socketRef.current.emit('end call', { to: currentCaller.id });

      if (currentStatus === 'ringing') {
        // I (caller) hung up before receiver answered — one record: caller=me, receiver=them, status=missed
        logCall(user._id, currentCaller.id, callType, 'missed', 0);

      } else if (currentStatus === 'incoming') {
        // I (receiver) declined — one record: caller=them, receiver=me, status=declined
        logCall(currentCaller.id, user._id, callType, 'declined', 0);

      } else if (currentStatus === 'connected' && callStartTimeRef.current) {
        // Call was active — one record with duration.
        // Determine who is the real caller vs receiver:
        // If status was 'ringing' originally, user is caller. If 'incoming', user is receiver.
        // We use caller.socketId to distinguish: if caller has a socketId field, user is the receiver.
        const duration = Math.round((Date.now() - callStartTimeRef.current) / 1000);
        if (currentCaller.socketId) {
          // I am the RECEIVER (caller.socketId was set from 'incoming call' event)
          logCall(currentCaller.id, user._id, callType, 'completed', duration);
        } else {
          // I am the CALLER (setCaller happened in startCall, no socketId)
          logCall(user._id, currentCaller.id, callType, 'completed', duration);
        }
      }
    }
    resetCall();
    // Delay so the DB write finishes before refreshing
    setTimeout(() => fetchCallHistory(), 500);
  };

  // Send Message API
  const sendMessage = async (chatId, text, type = 'text', content = null) => {
    if (!text || !chatId) return;
    socketRef.current.emit('stop typing', chatId);
    
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      // Optimistic update
      const tempId = `temp_${Date.now()}`;
      const tempMsg = {
        id: tempId,
        sender: 'me',
        text: text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'sent',
        type: type
      };
      
      setMessages(prev => ({
        ...prev,
        [chatId]: [...(prev[chatId] || []), tempMsg]
      }));

      const { data } = await axios.post('/api/messages', {
        content: text,
        chatId: chatId
      }, config);
      
      socketRef.current.emit('new message', data);
      
      // Update with actual message ID from DB
      setMessages(prev => {
        const chatsMsgs = prev[chatId].filter(m => m.id !== tempId);
        return {
          ...prev,
          [chatId]: [...chatsMsgs, {
             id: data._id,
             sender: 'me',
             text: data.content,
             time: new Date(data.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
             status: 'sent',
             type: 'text'
          }]
        };
      });

      fetchChats(); // Update latest message in sidebar
    } catch (error) {
       console.log('Failed to send message');
    }
  };

  // Helper APIs for accessing/creating new chats
  const createOrFetchChat = async (targetUserId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post('/api/chats', { userId: targetUserId }, config);
      await fetchChats(); // Refresh
      setSelectedChatId(data._id);
    } catch (error) {
      console.log('Error creating chat');
    }
  };

  const showConfirm = useCallback((title, message, onConfirm) => {
    setConfirmDialog({ isOpen: true, title, message, onConfirm });
  }, []);

  const closeConfirm = useCallback(() => {
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  }, []);
  
  // Stubs for remaining local-only functionality gracefully degrading
  const globalSearchMessages = []; 
  const editMessage = async (chatId, messageId, newText) => {
    if (!newText || !messageId || !user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.put(`/api/messages/${messageId}`, { content: newText }, config);
      
      socketRef.current.emit('edit message', data);
      
      setMessages((prev) => {
        const chatMsgs = prev[chatId] || [];
        return {
          ...prev,
          [chatId]: chatMsgs.map(m => m.id === messageId ? {
            ...m,
            text: data.content,
            edited: true
          } : m)
        };
      });
    } catch (error) {
       console.log('Failed to edit message');
    }
  };

  const deleteMessage = async (chatId, messageId) => {
    if (!messageId || !user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`/api/messages/${messageId}`, config);
      
      socketRef.current.emit('delete message', { chatId, messageId });
      
      setMessages((prev) => {
        const chatMsgs = prev[chatId] || [];
        return {
          ...prev,
          [chatId]: chatMsgs.filter(m => m.id !== messageId)
        };
      });
    } catch (error) {
       console.log('Failed to delete message');
    }
  };
  const votePoll = () => {};
  const deleteChat = async (chatId) => {
    if (!chatId || !user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`/api/chats/${chatId}`, config);
      // Remove from local state immediately
      setChats(prev => prev.filter(c => c.id !== chatId));
      if (selectedChatId === chatId) setSelectedChatId(null);
    } catch (error) {
      console.error('Failed to delete chat:', error);
    }
  };


  const filteredChats = useMemo(() => {
    const term = searchTerm.toLowerCase();
    if (!term) return chats;
    return chats.filter(chat => chat.name?.toLowerCase().includes(term));
  }, [chats, searchTerm]);

  const value = {
    user,
    setUser,
    chats: filteredChats,
    allChats: chats,
    messages,
    selectedChatId,
    setSelectedChatId,
    selectedChat,
    searchTerm,
    setSearchTerm,
    sendMessage,
    createOrFetchChat, // New exposed function
    editMessage,
    deleteMessage,
    deleteChat,
    setIsTyping,
    globalSearchMessages,
    votePoll,
    confirmDialog,
    showConfirm,
    closeConfirm,
    statuses,
    fetchStatuses,
    uploadStatus,
    deleteStatusItem,
    // Call exports
    callStatus,
    stream,
    remoteStream,
    caller,
    isVideoCall,
    startCall,
    answerCall,
    endCall,
    callHistory
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export { ChatContext };

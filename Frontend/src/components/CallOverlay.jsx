import React, { useEffect, useRef, useState } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, Maximize, Minimize } from 'lucide-react';

const CallOverlay = ({ stream, remoteStream, callStatus, onEndCall, onAnswerCall, remoteUser, isVideoCall }) => {
  const localVideoRef = useRef();
  const remoteVideoRef = useRef();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(!isVideoCall);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    let interval;
    if (callStatus === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (localVideoRef.current && stream) {
      localVideoRef.current.srcObject = stream;
      localVideoRef.current.play().catch(e => console.log('Local video play error:', e));
    }
  }, [stream]);

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
      remoteVideoRef.current.play().catch(e => console.log('Remote video play error:', e));
    }
  }, [remoteStream]);

  const toggleMute = () => {
    if (stream) {
      stream.getAudioTracks().forEach(track => (track.enabled = !track.enabled));
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (stream) {
      stream.getVideoTracks().forEach(track => (track.enabled = !track.enabled));
      setIsVideoOff(!isVideoOff);
    }
  };

  if (!callStatus || callStatus === 'idle') return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full h-full max-w-4xl max-h-[80vh] bg-[#111b21] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Remote Video / Avatar Area */}
        <div className="relative flex-1 min-h-0 bg-black flex items-center justify-center group">
          {remoteStream && isVideoCall ? (
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-wa-green shadow-2xl relative">
                <img src={remoteUser?.avatar} alt={remoteUser?.name} className="w-full h-full object-cover" />
                {remoteStream && (
                   <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border-t-2 border-wa-green animate-spin" />
                   </div>
                )}
              </div>
              <div className="text-center">
                <h2 className="text-3xl font-bold text-white tracking-tight">{remoteUser?.name}</h2>
                <p className="text-wa-green font-medium animate-pulse mt-1.5 uppercase text-xs tracking-widest">
                  {callStatus === 'ringing' ? 'Ringing...' : 
                   callStatus === 'incoming' ? 'Incoming call...' : 
                   callStatus === 'connected' ? `On Call • ${formatTime(callDuration)}` :
                   'Connecting...'}
                </p>
              </div>
              {/* If it's audio call, we still need a hidden video/audio element to play the stream */}
              {remoteStream && !isVideoCall && (
                <video ref={remoteVideoRef} autoPlay playsInline className="hidden" />
              )}
            </div>
          )}

          {/* Local Video (Picture-in-Picture) */}
          {stream && isVideoCall && (
            <div className="absolute top-6 right-6 w-32 h-48 md:w-48 md:h-64 bg-[#202c33] rounded-xl overflow-hidden shadow-xl border border-white/10 z-10 transition-all hover:scale-105">
               {isVideoOff ? (
                 <div className="w-full h-full flex items-center justify-center bg-gray-800">
                   <VideoOff className="text-gray-500 w-8 h-8" />
                 </div>
               ) : (
                <video
                  ref={localVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover mirror"
                />
               )}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="h-24 bg-[#202c33] flex items-center justify-center gap-6 px-6">
          <button
            onClick={toggleMute}
            className={`p-4 rounded-full transition-all ${isMuted ? 'bg-red-500 text-white' : 'bg-gray-700 text-wa-secondary hover:bg-gray-600'}`}
          >
            {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
          </button>

          {isVideoCall && (
            <button
              onClick={toggleVideo}
              className={`p-4 rounded-full transition-all ${isVideoOff ? 'bg-red-500 text-white' : 'bg-gray-700 text-wa-secondary hover:bg-gray-600'}`}
            >
              {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
            </button>
          )}

          {callStatus === 'incoming' ? (
            <>
              <button
                onClick={onAnswerCall}
                className="p-5 rounded-full bg-wa-green text-white hover:bg-wa-green-hover shadow-lg transform hover:scale-110 active:scale-95 transition-all"
              >
                <Phone size={28} />
              </button>
              <button
                onClick={onEndCall}
                className="p-5 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-lg transform hover:scale-110 active:scale-95 transition-all"
              >
                <PhoneOff size={28} />
              </button>
            </>
          ) : (
            <button
              onClick={onEndCall}
              className="p-5 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-lg transform hover:scale-110 active:scale-95 transition-all"
            >
              <PhoneOff size={28} />
            </button>
          )}
        </div>
      </div>
      
      <style>{`
        .mirror {
          transform: scaleX(-1);
        }
      `}</style>
    </div>
  );
};

export default CallOverlay;

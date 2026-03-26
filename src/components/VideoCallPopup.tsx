'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, VideoOff, Mic, MicOff, Phone, PhoneOff, X, Maximize2, Minimize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface VideoCallPopupProps {
  isOpen: boolean;
  onClose: () => void;
  callType: 'video' | 'audio';
  remoteStream?: MediaStream;
  localStream?: MediaStream;
  isMuted: boolean;
  isVideoOff: boolean;
  onToggleMute: () => void;
  onToggleVideo: () => void;
  onEndCall: () => void;
  callStatus: 'connecting' | 'connected' | 'ended';
  participantName?: string;
  duration?: number;
}

export function VideoCallPopup({
  isOpen,
  onClose,
  callType,
  remoteStream,
  localStream,
  isMuted,
  isVideoOff,
  onToggleMute,
  onToggleVideo,
  onEndCall,
  callStatus,
  participantName = 'Unknown',
  duration = 0
}: VideoCallPopupProps) {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [isMaximized, setIsMaximized] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  // Format call duration
  useEffect(() => {
    setCallDuration(duration);
  }, [duration]);

  // Update local video stream
  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  // Update remote video stream
  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className={`fixed ${
          isMaximized
            ? 'inset-4 z-[100]'
            : 'bottom-4 right-4 w-96 z-[100]'
        } bg-slate-900/85 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700/85 overflow-hidden flex flex-col`}
      >
        {/* Header */}
        <div className="bg-slate-800/85 backdrop-blur-sm border-b border-slate-700/85 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500/95 to-emerald-700/95 rounded-full flex items-center justify-center drop-shadow-lg">
                {callType === 'video' ? (
                  <Video className="w-5 h-5 text-white" />
                ) : (
                  <Phone className="w-5 h-5 text-white" />
                )}
              </div>
              <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-slate-800 ${
                callStatus === 'connected' ? 'bg-emerald-500' :
                callStatus === 'connecting' ? 'bg-amber-500' :
                'bg-red-500'
              }`} />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm drop-shadow-md">{participantName}</h3>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={`text-[10px] drop-shadow-sm ${
                  callStatus === 'connected' ? 'border-emerald-400 text-emerald-400' :
                  callStatus === 'connecting' ? 'border-amber-400 text-amber-400' :
                  'border-red-400 text-red-400'
                }`}>
                  {callStatus}
                </Badge>
                <span className="text-slate-200 text-xs drop-shadow-sm">{formatDuration(callDuration)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsMaximized(!isMaximized)}
              className="h-8 w-8 text-slate-300 hover:text-white drop-shadow-md"
            >
              {isMaximized ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={onClose}
              className="h-8 w-8 text-slate-300 hover:text-red-400 drop-shadow-md"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Video Area */}
        <div className={`relative flex-1 bg-slate-950/50 backdrop-blur-sm ${isMaximized ? 'min-h-0' : 'h-64'}`}>
          {/* Remote Video */}
          {callType === 'video' ? (
            <>
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
                style={{ transform: 'scaleX(-1)' }}
              />
              {!remoteStream && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/85 backdrop-blur-sm">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-md">
                      <Video className="w-8 h-8 text-slate-400" />
                    </div>
                    <p className="text-slate-300 text-sm drop-shadow-sm">
                      {callStatus === 'connecting' ? 'Connecting...' : 'No video signal'}
                    </p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900/85 to-slate-800/85 backdrop-blur-sm">
              <div className="text-center">
                <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
                  <Phone className="w-12 h-12 text-emerald-400 drop-shadow-lg" />
                </div>
                <p className="text-white text-lg font-semibold drop-shadow-md">{participantName}</p>
                <p className="text-slate-200 text-sm mt-1 drop-shadow-sm">Audio Call</p>
              </div>
            </div>
          )}

          {/* Local Video (Picture-in-Picture) */}
          {callType === 'video' && localStream && !isVideoOff && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`absolute bottom-4 right-4 w-32 h-24 bg-slate-800/50 backdrop-blur-sm rounded-lg overflow-hidden shadow-lg border-2 border-slate-600/85 ${
                isMaximized ? 'w-48 h-36' : ''
              }`}
            >
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
                style={{ transform: 'scaleX(-1)' }}
              />
              <div className="absolute top-2 left-2">
                <Badge variant="secondary" className="text-[9px] bg-black/50 text-white drop-shadow-sm">
                  You
                </Badge>
              </div>
            </motion.div>
          )}

          {/* Audio Visualizer for Audio Calls */}
          {callType === 'audio' && callStatus === 'connected' && (
            <div className="absolute bottom-0 left-0 right-0 h-20 flex items-end justify-center gap-1 pb-4 px-4">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-emerald-500/95 rounded-full"
                  animate={{
                    height: [20, 40 + Math.random() * 40, 20],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="bg-slate-800/85 backdrop-blur-sm border-t border-slate-700/85 px-4 py-4">
          <div className="flex items-center justify-center gap-3">
            <Button
              size="lg"
              variant={isMuted ? 'destructive' : 'outline'}
              onClick={onToggleMute}
              className={`h-14 w-14 rounded-full drop-shadow-md ${
                isMuted
                  ? 'bg-red-600/95 hover:bg-red-700/95'
                  : 'bg-slate-700/85 hover:bg-slate-600/85 border-slate-600/85'
              }`}
            >
              {isMuted ? (
                <MicOff className="w-6 h-6" />
              ) : (
                <Mic className="w-6 h-6" />
              )}
            </Button>

            {callType === 'video' && (
              <Button
                size="lg"
                variant={isVideoOff ? 'destructive' : 'outline'}
                onClick={onToggleVideo}
                className={`h-14 w-14 rounded-full drop-shadow-md ${
                  isVideoOff
                    ? 'bg-red-600/95 hover:bg-red-700/95'
                    : 'bg-slate-700/85 hover:bg-slate-600/85 border-slate-600/85'
                }`}
              >
                {isVideoOff ? (
                  <VideoOff className="w-6 h-6" />
                ) : (
                  <Video className="w-6 h-6" />
                )}
              </Button>
            )}

            <Button
              size="lg"
              variant="destructive"
              onClick={onEndCall}
              className="h-14 w-14 rounded-full bg-red-600/95 hover:bg-red-700/95 drop-shadow-md"
            >
              <PhoneOff className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

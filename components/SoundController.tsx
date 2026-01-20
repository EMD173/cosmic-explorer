import React, { useEffect, useRef } from 'react';

interface SoundControllerProps {
  muted: boolean;
}

const SoundController: React.FC<SoundControllerProps> = ({ muted }) => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const isInitialized = useRef(false);

  // Function to build the synth
  const initAudio = () => {
    if (isInitialized.current) return;
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0; // Start silent
    masterGain.connect(ctx.destination);
    gainNodeRef.current = masterGain;

    // Deep Space Drone (Option 1)
    // Low frequency sine waves with slight detuning
    const freqs = [55, 110, 112, 160]; 
    
    freqs.forEach(freq => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      // LFO for modulation (scifi wobble)
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = Math.random() * 0.2 + 0.1;
      
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 3.0;
      
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      const oscGain = ctx.createGain();
      oscGain.gain.value = 0.08; 
      
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      
      oscillatorsRef.current.push(osc);
    });

    isInitialized.current = true;
  };

  useEffect(() => {
    initAudio();
    
    return () => {
      oscillatorsRef.current.forEach(osc => osc.stop());
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
          audioCtxRef.current.close();
      }
    };
  }, []);

  // Handle Mute/Unmute Logic
  useEffect(() => {
    const ctx = audioCtxRef.current;
    const gain = gainNodeRef.current;

    if (ctx && gain) {
      if (muted) {
        // Fade out
        gain.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
      } else {
        // Critical: Resume context if suspended (browser autoplay policy)
        if (ctx.state === 'suspended') {
          ctx.resume().then(() => {
              // Fade in only after resume is successful
              gain.gain.setTargetAtTime(0.3, ctx.currentTime, 2.0); 
          });
        } else {
           gain.gain.setTargetAtTime(0.3, ctx.currentTime, 2.0); 
        }
      }
    }
  }, [muted]);

  return null;
};

export default SoundController;
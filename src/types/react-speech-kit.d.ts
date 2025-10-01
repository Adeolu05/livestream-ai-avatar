declare module 'react-speech-kit' {
  export interface SpeechSynthesisVoice {
    voiceURI: string;
    name: string;
    lang: string;
    localService: boolean;
    default: boolean;
  }

  export interface SpeechSynthesisUtterance {
    text: string;
    volume: number;
    rate: number;
    pitch: number;
    voice: SpeechSynthesisVoice | null;
    onstart?: () => void;
    onend?: () => void;
    onerror?: (event: any) => void;
  }

  export interface SpeechSynthesisHook {
    speak: (options: {
      text: string;
      voice?: SpeechSynthesisVoice;
      rate?: number;
      pitch?: number;
      volume?: number;
      onEnd?: () => void;
    }) => void;
    cancel: () => void;
    speaking: boolean;
    supported: boolean;
    voices: SpeechSynthesisVoice[];
  }

  export function useSpeechSynthesis(): SpeechSynthesisHook;
}

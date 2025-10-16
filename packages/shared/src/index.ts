export type Role = "OWNER" | "ADMIN" | "EDITOR" | "VIEWER";

export type PlanTier =
  | "FREE"
  | "STARTER"
  | "CREATOR"
  | "PRO"
  | "SCALE"
  | "BUSINESS"
  | "ENTERPRISE";

export type CreditUnit = "CHARACTERS" | "AUDIO_SECONDS" | "MINUTES";

export type JobStatus = "queued" | "processing" | "completed" | "failed";

export type CloneMode = "instant" | "pro";

export type AudioFormat = "wav" | "mp3" | "pcm";

export interface LanguageInfo {
  code: string;
  name: string;
}

export const LANGUAGES: LanguageInfo[] = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" },
  { code: "ru", name: "Russian" },
  { code: "uk", name: "Ukrainian" },
  { code: "tr", name: "Turkish" },
  { code: "ar", name: "Arabic" },
  { code: "he", name: "Hebrew" },
  { code: "hi", name: "Hindi" },
  { code: "ur", name: "Urdu" },
  { code: "bn", name: "Bengali" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
  { code: "ml", name: "Malayalam" },
  { code: "kn", name: "Kannada" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh-CN", name: "Chinese (Simplified)" },
  { code: "zh-TW", name: "Chinese (Traditional)" },
  { code: "vi", name: "Vietnamese" },
  { code: "th", name: "Thai" },
  { code: "id", name: "Indonesian" },
  { code: "ms", name: "Malay" },
  { code: "fil", name: "Filipino" },
  { code: "sv", name: "Swedish" },
  { code: "no", name: "Norwegian" },
  { code: "da", name: "Danish" },
  { code: "fi", name: "Finnish" },
  { code: "cs", name: "Czech" },
  { code: "sk", name: "Slovak" },
  { code: "hu", name: "Hungarian" },
  { code: "el", name: "Greek" },
  { code: "ro", name: "Romanian" },
  { code: "bg", name: "Bulgarian" },
  { code: "hr", name: "Croatian" },
  { code: "sr", name: "Serbian" }
];

export type VoiceGender = "male" | "female" | "neutral";
export type VoiceStyle =
  | "neutral"
  | "narration"
  | "conversational"
  | "promo"
  | "news"
  | "audiobook"
  | "emotional";

export interface Voice {
  id: string;
  name: string;
  description?: string;
  language: string; // BCP-47 code
  gender?: VoiceGender;
  styles?: VoiceStyle[];
  provider?: string;
  providerVoiceId?: string;
  teamId?: string;
  kind?: "system" | "cloned";
}

export interface TTSRequest {
  text?: string;
  ssml?: string;
  voiceId: string;
  language?: string;
  speed?: number; // 0.5 - 2.0
  pitch?: number; // semitones +/-
  style?: VoiceStyle;
  format?: AudioFormat;
  sampleRate?: number; // Hz
}

export interface TTSResponse {
  id: string;
  durationSec: number;
  sampleRate: number;
  format: AudioFormat;
  url?: string;
  base64?: string;
}

export interface STTResponse {
  text: string;
  language?: string;
  confidence?: number;
  words?: Array<{ word: string; startSec: number; endSec: number; speaker?: string }>;
}

export interface CloneJob {
  id: string;
  mode: CloneMode;
  status: JobStatus;
  voiceId?: string;
  error?: string;
  progress?: number;
}

export interface UsageLog {
  id: string;
  teamId: string;
  type: "TTS" | "STT" | "CLONE";
  creditsUsed: number;
  unit: CreditUnit;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface Project {
  id: string;
  teamId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export const SYSTEM_VOICES: Voice[] = [
  { id: "sys-en-1", name: "Avery", language: "en", gender: "female", styles: ["neutral", "conversational"] , kind: "system"},
  { id: "sys-en-2", name: "Miles", language: "en", gender: "male", styles: ["narration", "promo"], kind: "system" },
  { id: "sys-es-1", name: "Lucía", language: "es", gender: "female", styles: ["neutral", "news"], kind: "system" },
  { id: "sys-fr-1", name: "Étienne", language: "fr", gender: "male", styles: ["audiobook", "neutral"], kind: "system" }
];

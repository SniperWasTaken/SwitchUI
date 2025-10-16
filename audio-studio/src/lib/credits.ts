import { SubscriptionTier, ProjectType } from '@prisma/client'

// Credit costs per operation
export const CREDIT_COSTS = {
  TTS_PER_1K_CHARS: 100,
  STT_PER_MINUTE: 60,
  VOICE_CLONE_INSTANT: 1000,
  VOICE_CLONE_PROFESSIONAL: 5000,
  DUBBING_PER_MINUTE: 200,
  CONVERSATIONAL_AI_PER_MESSAGE: 50,
  MUSIC_GENERATION: 500,
}

// Monthly credits by tier
export const TIER_CREDITS: Record<SubscriptionTier, number> = {
  FREE: 10000,
  STARTER: 30000,
  CREATOR: 100000,
  PRO: 500000,
  SCALE: 2000000,
  BUSINESS: 11000000,
  ENTERPRISE: -1, // Unlimited/custom
}

// Pricing by tier (in cents)
export const TIER_PRICING: Record<SubscriptionTier, number> = {
  FREE: 0,
  STARTER: 500,
  CREATOR: 1100,
  PRO: 9900,
  SCALE: 33000,
  BUSINESS: 132000,
  ENTERPRISE: -1, // Custom
}

export const TIER_FEATURES = {
  FREE: {
    credits: 10000,
    tts: true,
    stt: true,
    studioProjects: 5,
    voiceCloning: false,
    dubbing: false,
    api: true,
    apiConcurrency: 1,
    commercialLicense: false,
  },
  STARTER: {
    credits: 30000,
    tts: true,
    stt: true,
    studioProjects: 20,
    voiceCloning: 'instant',
    dubbing: true,
    api: true,
    apiConcurrency: 3,
    commercialLicense: true,
    musicForAds: true,
  },
  CREATOR: {
    credits: 100000,
    tts: true,
    stt: true,
    studioProjects: 100,
    voiceCloning: 'professional',
    dubbing: true,
    api: true,
    apiConcurrency: 5,
    commercialLicense: true,
    musicForAds: true,
    usageBasedBilling: true,
    audioQuality: '192kbps',
  },
  PRO: {
    credits: 500000,
    tts: true,
    stt: true,
    studioProjects: -1, // Unlimited
    voiceCloning: 'professional',
    dubbing: true,
    api: true,
    apiConcurrency: 10,
    commercialLicense: true,
    musicForAds: true,
    usageBasedBilling: true,
    audioQuality: '44.1kHz PCM',
    prioritySupport: true,
  },
  SCALE: {
    credits: 2000000,
    tts: true,
    stt: true,
    studioProjects: -1,
    voiceCloning: 'professional',
    dubbing: true,
    api: true,
    apiConcurrency: 20,
    seats: 3,
    commercialLicense: true,
    musicForAds: true,
    usageBasedBilling: true,
    audioQuality: '44.1kHz PCM',
    prioritySupport: true,
    teamAdmin: true,
  },
  BUSINESS: {
    credits: 11000000,
    tts: true,
    stt: true,
    studioProjects: -1,
    voiceCloning: 'professional',
    professionalClones: 3,
    dubbing: true,
    api: true,
    apiConcurrency: 50,
    seats: 5,
    commercialLicense: true,
    musicForAds: true,
    usageBasedBilling: true,
    audioQuality: '44.1kHz PCM',
    prioritySupport: true,
    dedicatedSupport: true,
    teamAdmin: true,
    lowLatencyTTS: true,
  },
  ENTERPRISE: {
    credits: -1, // Custom
    tts: true,
    stt: true,
    studioProjects: -1,
    voiceCloning: 'professional',
    professionalClones: -1,
    dubbing: true,
    managedDubbing: true,
    api: true,
    apiConcurrency: 100,
    seats: -1, // Custom
    commercialLicense: true,
    musicForAds: true,
    usageBasedBilling: true,
    audioQuality: '44.1kHz PCM',
    prioritySupport: true,
    dedicatedSupport: true,
    teamAdmin: true,
    lowLatencyTTS: true,
    customDPA: true,
    hipaaBAA: true,
    sso: true,
    scim: true,
    auditLogs: true,
  },
}

export function calculateCreditsUsed(type: ProjectType, amount: number): number {
  switch (type) {
    case 'TTS':
      return Math.ceil((amount / 1000) * CREDIT_COSTS.TTS_PER_1K_CHARS)
    case 'STT':
      return Math.ceil(amount * CREDIT_COSTS.STT_PER_MINUTE)
    case 'VOICE_CLONE':
      return CREDIT_COSTS.VOICE_CLONE_INSTANT
    case 'DUBBING':
      return Math.ceil(amount * CREDIT_COSTS.DUBBING_PER_MINUTE)
    case 'CONVERSATIONAL_AI':
      return amount * CREDIT_COSTS.CONVERSATIONAL_AI_PER_MESSAGE
    case 'MUSIC':
      return CREDIT_COSTS.MUSIC_GENERATION
    default:
      return 0
  }
}

// JavaScript/TypeScript SDK Example
export const jsSDKExample = `
import { AudioAIStudio } from '@audioaistudio/sdk'

// Initialize the client
const client = new AudioAIStudio({
  apiKey: 'your-api-key-here'
})

// Text-to-Speech
async function generateSpeech() {
  try {
    const result = await client.tts.generate({
      text: "Hello, this is a sample text for speech synthesis.",
      voiceId: "sarah",
      settings: {
        language: "en",
        speed: 1.0,
        pitch: 1.0
      }
    })
    
    console.log('Audio URL:', result.audioUrl)
    console.log('Credits used:', result.creditsUsed)
  } catch (error) {
    console.error('TTS Error:', error)
  }
}

// Speech-to-Text
async function transcribeAudio() {
  try {
    const result = await client.stt.transcribe({
      audioUrl: "https://example.com/audio.mp3",
      language: "auto",
      enableDiarization: true
    })
    
    console.log('Transcript:', result.transcript)
    console.log('Confidence:', result.confidence)
    console.log('Speakers:', result.speakers)
  } catch (error) {
    console.error('STT Error:', error)
  }
}

// Voice Cloning
async function createVoiceClone() {
  try {
    const result = await client.voices.create({
      name: "My Voice Clone",
      language: "en",
      type: "instant_clone",
      sampleAudioUrls: [
        "https://example.com/sample1.wav",
        "https://example.com/sample2.wav"
      ]
    })
    
    console.log('Voice created:', result.voice.id)
  } catch (error) {
    console.error('Voice cloning error:', error)
  }
}

// List voices
async function listVoices() {
  try {
    const result = await client.voices.list({
      type: "preset",
      language: "en"
    })
    
    console.log('Available voices:', result.voices)
  } catch (error) {
    console.error('Error listing voices:', error)
  }
}
`

// Python SDK Example
export const pythonSDKExample = `
from audioaistudio import AudioAIStudio

# Initialize the client
client = AudioAIStudio(api_key="your-api-key-here")

# Text-to-Speech
def generate_speech():
    try:
        result = client.tts.generate(
            text="Hello, this is a sample text for speech synthesis.",
            voice_id="sarah",
            settings={
                "language": "en",
                "speed": 1.0,
                "pitch": 1.0
            }
        )
        
        print(f"Audio URL: {result.audio_url}")
        print(f"Credits used: {result.credits_used}")
    except Exception as error:
        print(f"TTS Error: {error}")

# Speech-to-Text
def transcribe_audio():
    try:
        result = client.stt.transcribe(
            audio_url="https://example.com/audio.mp3",
            language="auto",
            enable_diarization=True
        )
        
        print(f"Transcript: {result.transcript}")
        print(f"Confidence: {result.confidence}")
        print(f"Speakers: {result.speakers}")
    except Exception as error:
        print(f"STT Error: {error}")

# Voice Cloning
def create_voice_clone():
    try:
        result = client.voices.create(
            name="My Voice Clone",
            language="en",
            type="instant_clone",
            sample_audio_urls=[
                "https://example.com/sample1.wav",
                "https://example.com/sample2.wav"
            ]
        )
        
        print(f"Voice created: {result.voice.id}")
    except Exception as error:
        print(f"Voice cloning error: {error}")

# List voices
def list_voices():
    try:
        result = client.voices.list(
            type="preset",
            language="en"
        )
        
        print(f"Available voices: {result.voices}")
    except Exception as error:
        print(f"Error listing voices: {error}")
`

// cURL Examples
export const curlExamples = `
# Text-to-Speech
curl -X POST https://api.audioaistudio.com/v1/tts \\
  -H "Authorization: Bearer your-api-key-here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Hello, this is a sample text for speech synthesis.",
    "voiceId": "sarah",
    "settings": {
      "language": "en",
      "speed": 1.0,
      "pitch": 1.0
    }
  }'

# Speech-to-Text
curl -X POST https://api.audioaistudio.com/v1/stt \\
  -H "Authorization: Bearer your-api-key-here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "audioUrl": "https://example.com/audio.mp3",
    "language": "auto",
    "enableDiarization": true
  }'

# List Voices
curl -X GET "https://api.audioaistudio.com/v1/voices?type=preset&language=en" \\
  -H "Authorization: Bearer your-api-key-here"

# Create Voice Clone
curl -X POST https://api.audioaistudio.com/v1/voices \\
  -H "Authorization: Bearer your-api-key-here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "My Voice Clone",
    "language": "en",
    "type": "instant_clone",
    "sampleAudioUrls": [
      "https://example.com/sample1.wav",
      "https://example.com/sample2.wav"
    ]
  }'
`

// Rate Limiting Information
export const rateLimits = {
  free: {
    requests_per_minute: 10,
    requests_per_hour: 100,
    requests_per_day: 1000
  },
  starter: {
    requests_per_minute: 30,
    requests_per_hour: 500,
    requests_per_day: 5000
  },
  creator: {
    requests_per_minute: 100,
    requests_per_hour: 2000,
    requests_per_day: 20000
  },
  pro: {
    requests_per_minute: 300,
    requests_per_hour: 10000,
    requests_per_day: 100000
  }
}

// Webhook Examples
export const webhookExamples = `
// Webhook payload for TTS completion
{
  "event": "tts.completed",
  "data": {
    "jobId": "job_123456789",
    "status": "completed",
    "audioUrl": "https://cdn.audioaistudio.com/audio/output.mp3",
    "duration": 45.2,
    "creditsUsed": 5,
    "userId": "user_123",
    "createdAt": "2024-01-15T10:30:00Z",
    "completedAt": "2024-01-15T10:30:45Z"
  }
}

// Webhook payload for voice clone completion
{
  "event": "voice_clone.completed",
  "data": {
    "voiceId": "voice_123456789",
    "name": "My Voice Clone",
    "status": "completed",
    "type": "professional_clone",
    "userId": "user_123",
    "createdAt": "2024-01-15T08:00:00Z",
    "completedAt": "2024-01-15T10:30:00Z"
  }
}

// Webhook payload for STT completion
{
  "event": "stt.completed",
  "data": {
    "jobId": "job_987654321",
    "status": "completed",
    "transcript": "This is the transcribed text from the audio file.",
    "confidence": 0.95,
    "duration": 120.5,
    "wordCount": 42,
    "speakers": 2,
    "userId": "user_123",
    "createdAt": "2024-01-15T11:00:00Z",
    "completedAt": "2024-01-15T11:02:30Z"
  }
}
`
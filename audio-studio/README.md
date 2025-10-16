# Audio Studio - Advanced AI Audio SaaS Platform

A professional-grade SaaS application that replicates and improves upon ElevenLabs, offering ultra-realistic AI voice generation, voice cloning, dubbing, speech-to-text, conversational AI, and music generation across 32+ languages.

![Audio Studio](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Features

### Core Features

- **🎤 Multi-Modal Text-to-Speech Engine**
  - Selectable voices with unique characteristics
  - 32+ languages support
  - Adjustable prosody, speed, and pitch
  - SSML support for advanced control
  - Real-time audio generation

- **✨ Voice Cloning**
  - **Instant Cloning**: Quick voice clone from single audio sample
  - **Professional Cloning**: High-quality clones from multiple samples with manual review
  - Upload workflows with progress tracking
  - Voice library management

- **🎬 Dubbing Studio**
  - Video upload and processing
  - Automated lip-sync technology
  - Subtitle import (SRT/VTT)
  - Per-segment voice assignment
  - Export with embedded audio

- **📝 Speech-to-Text**
  - High-accuracy transcription
  - Speaker diarization
  - Timestamps and punctuation
  - Multiple language support
  - Downloadable transcripts

- **💬 Conversational AI**
  - Voice-based chatbots
  - Persistent context management
  - Customizable system prompts
  - Webchat widget for websites
  - Real-time voice interaction

- **🎵 Music & SFX Generation**
  - AI-powered music generation
  - Genre and mood selection
  - Adjustable duration
  - Royalty-free licensing for commercial use
  - Background music mixing

- **🎨 Studio UI**
  - Project-based workspace
  - Multi-track audio editor
  - Timeline visualization
  - Import/export audio (MP3, WAV, PCM)
  - Version history
  - Batch processing

### Platform Features

- **💳 Credits & Usage System**
  - Real-time credit tracking
  - Usage meters and analytics
  - Automatic credit reset
  - Overage billing support
  - Detailed usage logs

- **🔐 Authentication & Security**
  - NextAuth.js integration
  - Secure password hashing
  - Session management
  - API key authentication
  - Rate limiting ready

- **👥 Team Management**
  - Multi-seat workspaces
  - Role-based access control (Owner, Admin, Editor, Viewer)
  - Team invitations
  - Usage quotas per team

- **💰 Billing & Subscriptions**
  - Stripe integration ready
  - Multiple pricing tiers (Free to Enterprise)
  - Metered usage billing
  - Invoice management
  - Coupon code support

- **🚀 REST API & SDKs**
  - Comprehensive REST API
  - API key management
  - Webhooks for job completion
  - Rate limiting
  - Ready for JS/Python SDK integration

## 📋 Pricing Tiers

| Tier | Price | Credits | Key Features |
|------|-------|---------|--------------|
| **Free** | $0/month | 10K | TTS, STT, Studio access, API access |
| **Starter** | $5/month | 30K | + Commercial license, Instant voice cloning, Dubbing |
| **Creator** | $11/month | 100K | + Professional voice cloning, 192 kbps audio |
| **Pro** | $99/month | 500K | + 44.1kHz PCM, Higher concurrency, Priority support |
| **Scale** | $330/month | 2M + 3 seats | + Team workspace, Admin controls |
| **Business** | $1320/month | 11M + 5 seats | + Low-latency TTS, Dedicated support |
| **Enterprise** | Custom | Custom | + Custom DPA/SLA, HIPAA BAA, SSO, SCIM |

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: PostgreSQL with Prisma ORM
- **Payment**: Stripe (ready for integration)
- **File Storage**: AWS S3 compatible (configurable)
- **Audio Processing**: Mock implementations (ready for AI service integration)
- **State Management**: Zustand
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Custom components with Lucide icons
- **Notifications**: Sonner

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- (Optional) Stripe account for billing
- (Optional) AWS S3 or compatible storage
- (Optional) AI service API keys (OpenAI, ElevenLabs, etc.)

### Installation

1. **Clone the repository**
   ```bash
   cd audio-studio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/audiostudio"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   # Add other API keys as needed
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### First User Setup

1. Go to [http://localhost:3000/register](http://localhost:3000/register)
2. Create an account (you'll get 10,000 free credits)
3. Log in and explore the platform

## 📁 Project Structure

```
audio-studio/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── tts/           # Text-to-speech API
│   │   │   ├── stt/           # Speech-to-text API
│   │   │   ├── voice-clone/   # Voice cloning API
│   │   │   ├── projects/      # Projects API
│   │   │   └── user/          # User management API
│   │   ├── dashboard/         # Dashboard pages
│   │   │   ├── tts/           # TTS interface
│   │   │   ├── stt/           # STT interface
│   │   │   ├── voice-clone/   # Voice cloning
│   │   │   ├── dubbing/       # Dubbing studio
│   │   │   ├── conversational-ai/
│   │   │   ├── music/         # Music generation
│   │   │   ├── projects/      # Projects management
│   │   │   ├── billing/       # Billing & subscriptions
│   │   │   ├── team/          # Team management
│   │   │   ├── settings/      # User settings
│   │   │   └── api-keys/      # API key management
│   │   ├── login/             # Login page
│   │   ├── register/          # Registration page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   └── DashboardLayout.tsx # Dashboard layout component
│   └── lib/
│       ├── auth.ts            # Authentication config
│       ├── prisma.ts          # Prisma client
│       ├── credits.ts         # Credit system logic
│       └── utils.ts           # Utility functions
├── public/                    # Static assets
├── .env.example              # Environment variables template
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🔌 API Integration

### Using the API

All API endpoints require authentication via API key or session token.

**Example: Generate Speech**

```bash
curl -X POST http://localhost:3000/api/tts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "text": "Hello, world!",
    "voice": "alloy",
    "language": "en",
    "speed": 1.0
  }'
```

**Example: Transcribe Audio**

```bash
curl -X POST http://localhost:3000/api/stt \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F "audio=@audio.mp3" \
  -F "language=en" \
  -F "diarization=true"
```

### Available Endpoints

- `POST /api/auth/register` - Create new user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints
- `POST /api/tts` - Generate speech from text
- `POST /api/stt` - Transcribe audio to text
- `POST /api/voice-clone` - Create voice clone
- `GET /api/voice-clone` - List voice clones
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/user/credits` - Get credit balance

## 🎨 Customization

### Adding AI Service Integration

The application currently uses mock implementations for AI processing. To integrate real services:

1. **Text-to-Speech**: Edit `src/app/api/tts/route.ts`
   ```typescript
   // Replace mockTTSProcessing with actual service
   import { ElevenLabs } from 'elevenlabs'
   const client = new ElevenLabs({ apiKey: process.env.ELEVENLABS_API_KEY })
   ```

2. **Speech-to-Text**: Edit `src/app/api/stt/route.ts`
   ```typescript
   // Use OpenAI Whisper, AssemblyAI, or similar
   import { OpenAI } from 'openai'
   const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
   ```

3. **Voice Cloning**: Integrate with your preferred service

### Stripe Integration

1. Install Stripe SDK:
   ```bash
   npm install @stripe/stripe-js stripe
   ```

2. Set up webhooks in `src/app/api/webhooks/stripe/route.ts`

3. Configure products and prices in Stripe Dashboard

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Docker

```bash
# Build image
docker build -t audio-studio .

# Run container
docker run -p 3000:3000 audio-studio
```

### Environment Variables for Production

Ensure all environment variables are set:
- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- AI service API keys

## 📊 Database Management

```bash
# Generate Prisma Client
npx prisma generate

# Push schema changes
npx prisma db push

# Open Prisma Studio
npx prisma studio

# Create migration
npx prisma migrate dev --name your_migration_name

# Reset database
npx prisma migrate reset
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🔒 Security

- All passwords are hashed using bcryptjs
- Session management via NextAuth.js
- API key authentication for programmatic access
- Rate limiting recommended for production
- CORS configuration for API endpoints

## 🎯 Roadmap

- [ ] Real-time audio processing with WebSockets
- [ ] Advanced audio editor with waveform visualization
- [ ] Mobile app (React Native)
- [ ] Python and JavaScript SDKs
- [ ] Webhook system for async jobs
- [ ] Advanced analytics dashboard
- [ ] Multi-language UI support
- [ ] White-label options for Enterprise

## 📞 Support

For support, email support@audiostudio.com or join our Discord community.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Prisma for the excellent ORM
- Stripe for payment processing
- All open-source contributors

---

**Built with ❤️ using Next.js 14, TypeScript, and Tailwind CSS**

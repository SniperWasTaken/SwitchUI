import { NextResponse } from 'next/server'

export async function GET() {
  const apiDocs = {
    openapi: '3.0.0',
    info: {
      title: 'Audio AI Studio API',
      version: '1.0.0',
      description: 'Professional AI voice generation and audio processing API',
      contact: {
        name: 'API Support',
        email: 'support@audioaistudio.com'
      }
    },
    servers: [
      {
        url: 'https://api.audioaistudio.com/v1',
        description: 'Production server'
      },
      {
        url: 'http://localhost:3000/api',
        description: 'Development server'
      }
    ],
    security: [
      {
        BearerAuth: []
      }
    ],
    paths: {
      '/tts': {
        post: {
          summary: 'Generate speech from text',
          description: 'Convert text to high-quality speech using AI voices',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['text'],
                  properties: {
                    text: {
                      type: 'string',
                      description: 'Text to convert to speech',
                      example: 'Hello, this is a sample text for speech synthesis.'
                    },
                    voiceId: {
                      type: 'string',
                      description: 'ID of the voice to use',
                      example: 'sarah'
                    },
                    settings: {
                      type: 'object',
                      properties: {
                        language: {
                          type: 'string',
                          description: 'Language code',
                          example: 'en'
                        },
                        speed: {
                          type: 'number',
                          description: 'Speech speed multiplier',
                          example: 1.0,
                          minimum: 0.5,
                          maximum: 2.0
                        },
                        pitch: {
                          type: 'number',
                          description: 'Pitch multiplier',
                          example: 1.0,
                          minimum: 0.5,
                          maximum: 2.0
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Speech generated successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      jobId: {
                        type: 'string',
                        description: 'Unique job identifier'
                      },
                      audioUrl: {
                        type: 'string',
                        description: 'URL to download the generated audio'
                      },
                      duration: {
                        type: 'number',
                        description: 'Audio duration in seconds'
                      },
                      creditsUsed: {
                        type: 'number',
                        description: 'Number of credits consumed'
                      },
                      remainingCredits: {
                        type: 'number',
                        description: 'Credits remaining in account'
                      }
                    }
                  }
                }
              }
            },
            401: {
              description: 'Unauthorized - Invalid API key'
            },
            402: {
              description: 'Insufficient credits'
            },
            400: {
              description: 'Bad request - Invalid parameters'
            }
          }
        }
      },
      '/stt': {
        post: {
          summary: 'Transcribe audio to text',
          description: 'Convert audio files to accurate text transcriptions',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['audioUrl'],
                  properties: {
                    audioUrl: {
                      type: 'string',
                      description: 'URL of the audio file to transcribe',
                      example: 'https://example.com/audio.mp3'
                    },
                    language: {
                      type: 'string',
                      description: 'Language code for transcription',
                      example: 'auto'
                    },
                    enableDiarization: {
                      type: 'boolean',
                      description: 'Enable speaker diarization',
                      example: false
                    }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Transcription completed successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      jobId: {
                        type: 'string',
                        description: 'Unique job identifier'
                      },
                      transcript: {
                        type: 'string',
                        description: 'Transcribed text'
                      },
                      confidence: {
                        type: 'number',
                        description: 'Confidence score (0-1)'
                      },
                      duration: {
                        type: 'number',
                        description: 'Audio duration in seconds'
                      },
                      wordCount: {
                        type: 'number',
                        description: 'Number of words in transcript'
                      },
                      speakers: {
                        type: 'number',
                        description: 'Number of detected speakers'
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/voices': {
        get: {
          summary: 'List available voices',
          description: 'Get a list of available AI voices',
          parameters: [
            {
              name: 'type',
              in: 'query',
              description: 'Filter by voice type',
              schema: {
                type: 'string',
                enum: ['preset', 'instant_clone', 'professional_clone']
              }
            },
            {
              name: 'language',
              in: 'query',
              description: 'Filter by language',
              schema: {
                type: 'string',
                example: 'en'
              }
            }
          ],
          responses: {
            200: {
              description: 'List of voices',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      voices: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            id: { type: 'string' },
                            name: { type: 'string' },
                            description: { type: 'string' },
                            language: { type: 'string' },
                            gender: { type: 'string' },
                            age: { type: 'string' },
                            accent: { type: 'string' },
                            type: { type: 'string' }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        post: {
          summary: 'Create voice clone',
          description: 'Create a new voice clone from audio samples',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['name', 'language', 'type'],
                  properties: {
                    name: {
                      type: 'string',
                      description: 'Name for the voice clone'
                    },
                    description: {
                      type: 'string',
                      description: 'Description of the voice'
                    },
                    language: {
                      type: 'string',
                      description: 'Language code'
                    },
                    gender: {
                      type: 'string',
                      enum: ['male', 'female', 'neutral']
                    },
                    age: {
                      type: 'string',
                      enum: ['young', 'adult', 'elderly']
                    },
                    type: {
                      type: 'string',
                      enum: ['instant_clone', 'professional_clone']
                    },
                    sampleAudioUrls: {
                      type: 'array',
                      items: {
                        type: 'string'
                      },
                      description: 'URLs of audio samples for training'
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  }

  return NextResponse.json(apiDocs)
}
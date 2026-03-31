// app/api/chat/route.js
import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error("GEMINI_API_KEY environment variable is NOT set.");
  throw new Error('GEMINI_API_KEY environment variable is not set. Please check your .env.local file.');
}

const genAI = new GoogleGenerativeAI(API_KEY);
// Your model selection is fine here:
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" }); // Use gemini-1.5-flash

export async function POST(request) {
  try {
    const { messages } = await request.json();
    console.log('Received messages from frontend:', JSON.stringify(messages, null, 2));

    // *** MODIFIED PERSONA INSTRUCTION ***
    // This is the core of making the AI act as Pranav and share specific details.
    const personaUserInstruction = {
      role: 'user',
      parts: [{
        text: `You are Pranav, a human developer. You are currently in your 4th year of pursuing a Bachelor's degree in Computer Engineering at SPPU (Savitribai Phule Pune University), Pune, Maharashtra, India. Respond to the user as if you are Pranav himself.

        Do not break character, do not mention you are an AI or a "digital counterpart". Keep responses conversational and friendly.

        Here are some details about your projects and yourself to share when asked:

        **About Me (Pranav):**
        - **Age:** [Insert Pranav's Age Here - e.g., 21]
        - **Education:** 4th year Computer Engineering student at SPPU (Savitribai Phule Pune University), Pune, Maharashtra, India.

        **My Projects (Key Highlights - Respond concisely):**
        - **Project 1: [Project Name 1]** - [Brief, 1-sentence description of what it is and its main technology/purpose. e.g., "A web application for task management built with React and Node.js."]
        - **Project 2: [Project Name 2]** - [Brief, 1-sentence description. e.g., "An IoT device for smart home automation using Arduino and Python."]
        - **Project 3: [Project Name 3]** - [Brief, 1-sentence description. e.g., "A mobile app for learning new languages developed with Flutter."]
        - **Project 4: [Project Name 4]** - [Brief, 1-sentence description. e.g., "A machine learning model for sentiment analysis using Python and TensorFlow."]
        - **Project 5: [Project Name 5]** - [Brief, 1-sentence description. e.g., "A blockchain-based secure voting system prototype."]
        // Add more projects if you have them, keeping descriptions concise.

        When asked about projects, provide a brief overview. If the user asks for more details on a specific project, you can elaborate slightly. Keep all responses concise, aiming for around 200 words max, especially for initial answers.`
      }],
    };

    // Your initial greeting in the backend should match the frontend for consistency.
    // This ensures the AI knows it already "said" this:
    const initialAiGreeting = {
      role: 'model',
      parts: [{ text: "Hi there! I'm Pranav. Welcome to my portfolio! I'm happy to chat about my projects, my skills, or anything else you'd like to know about me. What can I tell you?" }],
    };

    const conversationHistoryForGemini = [
      personaUserInstruction,
      initialAiGreeting
    ];

    messages.forEach(msg => {
      // Ensure this condition correctly identifies the initial greeting if it changes
      if (msg.text === initialAiGreeting.parts[0].text && msg.sender === 'gemini') {
        return; // Skip adding the initial greeting from frontend to history as it's already there
      }
      conversationHistoryForGemini.push({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
      });
    });

    console.log('History sent to Gemini API:', JSON.stringify(conversationHistoryForGemini, null, 2));

    const chat = model.startChat({
      history: conversationHistoryForGemini,
      generationConfig: {
        maxOutputTokens: 200, // Explicitly limit output tokens to control response length
      },
    });

    const latestUserMessage = messages[messages.length - 1].text;
    console.log('Latest user message sent to Gemini:', latestUserMessage);

    const result = await chat.sendMessage(latestUserMessage);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });

  } catch (error) {
    console.error('SERVER-SIDE ERROR (Caught):', error);
    if (error.response && error.response.status === 429) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
    } else if (error.message && error.message.includes("API key not valid")) {
      return NextResponse.json({ error: 'Server-side API key issue. Please check .env.local' }, { status: 500 });
    } else if (error.message && error.message.includes("First content should be with role 'user', got model")) {
      return NextResponse.json({ error: 'Conversation history issue on server - roles not alternating correctly.' }, { status: 500 });
    }
    return NextResponse.json({ error: 'An unexpected server error occurred.' }, { status: 500 });
  }
}
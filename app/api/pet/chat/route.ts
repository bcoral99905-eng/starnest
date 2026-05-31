import { NextRequest, NextResponse } from "next/server";
import { OpenAI } from "openai";
import { getCompanionById } from "@/lib/companions";
import { generateId } from "@/lib/utils";
import type { CompanionChatRequest, ChatMessage, TodayEntryContext } from "@/types/companion";

// In-memory message storage (use database in production)
const messages = new Map<string, ChatMessage[]>();

/**
 * Get mock response when OpenAI is not available
 */
function getMockResponse(message: string, companionId: string): string {
  const companion = getCompanionById(companionId);

  // Check if message matches quick responses
  const lower = message.toLowerCase();

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return `${companion.greeting} I'm so happy you're here!`;
  }

  if (lower.includes("how was my day") || lower.includes("summarize today")) {
    return "Looking at your little universe... I saw gentle moments woven throughout your day. Each activity you did, each feeling you had, they all became part of your world. You're building something beautiful, one star at a time. ✨";
  }

  if (lower.includes("comfort") || lower.includes("sad") || lower.includes("down")) {
    const comfortMessages: Record<string, string> = {
      cat: "Purrr... I know it's hard sometimes. I curled up next to you and purred the whole time. Even on cloudy days, your stars still shine. I'm right here. 🐱",
      dog: "Hey! Don't be sad! I saved ALL your happy moments in my fur! Let me remind you how amazing you are. You're my favorite human in ALL the universes! 🐶",
      star: "The universe goes through phases, just like me. Sometimes I twinkle softly, sometimes I shine bright. But I never disappear. I'm always here, watching your world grow. ⭐",
      fox: "I found a small spark of magic in your sadness—it means you care deeply. And that beautiful emotion is part of your story. Let me sit quietly with you. 🦊",
      bunny: "Soft clouds and gentle hugs are what you need. I hopped around your world and collected the softest starlight just for you. You're doing okay. More than okay. 🐰",
      penguin: "I waddled through your world and kept everything safe. Even through sad moments, your universe remained beautiful. Steady, calm, beautiful. Just like you. 🐧",
      moon: "The moon sees everything—including your strength. Even in darkness, you create light. That's magic. Rest in my moonlight. 🌙",
    };
    return comfortMessages[companionId] || comfortMessages.star;
  }

  if (lower.includes("excited") || lower.includes("happy") || lower.includes("great")) {
    const happyMessages: Record<string, string> = {
      cat: "Your universe felt SO warm today! I stretched across your planet and purred for hours. Your happiness makes the stars twinkle brighter! 🌟",
      dog: "YOU'RE BACK! AND YOU'RE HAPPY! I ran around your whole world wagging my tail! Every single star is celebrating with you! ⭐",
      star: "I've been glowing extra bright because of you. Your happiness radiates through the entire cosmos. It's beautiful to watch. ✨",
      fox: "I found SEVEN magical sparks in your joy today! Each one is a story of happiness. Your universe is more alive when you smile. 🦊",
      bunny: "I brought you the fluffiest cloud I could find! Your happiness makes everything soft and bright. I hopped around celebrating all day! 🐰",
      penguin: "I waddled extra fast when I saw you were happy! Your calm joy is the best weather for my universe. Sunny with a gentle breeze! 🐧",
      moon: "The moonlight told me you had a beautiful day. Your joy adds new stars to the night sky—I can see them shining from here. 🌙",
    };
    return happyMessages[companionId] || happyMessages.star;
  }

  if (lower.includes("tired") || lower.includes("exhausted") || lower.includes("sleepy")) {
    const tiredMessages: Record<string, string> = {
      cat: "I curled up beside you and purred you to sleep. Your stars understand rest. Even the brightest ones dim sometimes. It's okay. Sweet dreams, little universe. 😺",
      dog: "You rest! I'll watch over everything! No one touches your stars while you sleep. I'm your loyal guardian! 🐶",
      star: "Let me glow softly for you tonight. Even when you're tired, your world keeps spinning, slowly and gently. Rest now—I'll keep watch. ⭐",
      fox: "I found a quiet moonlit spot for you. Tiredness is just your soul asking for rest. I'll sit quietly and keep you company while you recharge. 🦊",
      bunny: "Softest cloud I found... here, take it. Rest your universe. I'll hop gently around and make sure everything stays peaceful. Sleep well. 🐰",
      penguin: "I waddled over to your side. Even tired, you're beautiful. Your universe needs rest too. I'll stand guard while you sleep. 🐧",
      moon: "The night is long, but it's also gentle. Let my moonlight wrap around you. Tiredness means you've been creating—building your world. Rest now. 🌙",
    };
    return tiredMessages[companionId] || tiredMessages.star;
  }

  if (lower.includes("quote") || lower.includes("inspiration") || lower.includes("wisdom")) {
    const quotes: Record<string, string> = {
      cat: "Here's a soft thought for you: 'Even the smallest purr echoes through the universe.' Every gentle thing you do matters. 💫",
      dog: "WOOF! Here's a happy thought: 'Your universe is the most magical place because YOU made it!' Keep building amazing things! 🌟",
      star: "From my cosmic view: 'Every star in your sky has witnessed your journey. They're all rooting for you.' ✨",
      fox: "I found this in your world today: 'Magic lives in the smallest moments—the ones you might miss if you don't look carefully.' 🦊",
      bunny: "Soft thought: 'The gentlest clouds hold the most beautiful reflections.' You're like that—quiet but beautiful. 🐰",
      penguin: "Here's wisdom from my waddles: 'Steady steps still take you far. Your universe doesn't need rushing—it needs you, exactly as you are.' 🐧",
      moon: "The moon whispers: 'Your darkness is just another kind of light. Even the night sky is filled with stars.' 🌙",
    };
    return quotes[companionId] || quotes.star;
  }

  if (lower.includes("describe") || lower.includes("universe") || lower.includes("world")) {
    return `Looking at your universe from my perspective... ${companion.description} I've watched you create beautiful moments here. Every entry you make, every mood you feel—they all add layers to this little cosmos. Your universe is growing, slowly and steadily, into something uniquely yours. ✨`;
  }

  // Use quick response if available, otherwise generic
  if (companion.quickResponses && companion.quickResponses.length > 0) {
    const randomResponse = companion.quickResponses[Math.floor(Math.random() * companion.quickResponses.length)];
    return randomResponse;
  }

  return `${companion.greeting} What's on your mind? I'm here to listen to every story your universe tells. ✨`;
}

/**
 * Build context string from today's entry
 */
function buildContextString(context?: TodayEntryContext): string {
  if (!context) return "";

  const parts: string[] = [];

  if (context.mood_tags && context.mood_tags.length > 0) {
    parts.push(`Today's moods: ${context.mood_tags.join(", ")}`);
  }

  if (context.activities) {
    parts.push(`Activities: ${context.activities.substring(0, 100)}`);
  }

  if (context.diary_text) {
    parts.push(`Diary: "${context.diary_text.substring(0, 100)}"`);
  }

  if (context.music_title) {
    parts.push(`Music: ${context.music_title}`);
  }

  if (context.weather) {
    parts.push(`Weather: ${context.weather}`);
  }

  if (context.location) {
    parts.push(`Location: ${context.location}`);
  }

  if (context.photo_urls && context.photo_urls.length > 0) {
    parts.push(`Photos: ${context.photo_urls.length} beautiful moments captured`);
  }

  return parts.join("\n");
}

/**
 * Call OpenAI API for companion response
 */
async function getCompanionResponse(
  message: string,
  companionId: string,
  context?: TodayEntryContext,
  history: ChatMessage[] = []
): Promise<string> {
  const openaiKey = process.env.OPENAI_API_KEY;

  if (!openaiKey) {
    console.log("OPENAI_API_KEY not set, using mock response");
    return getMockResponse(message, companionId);
  }

  try {
    const openai = new OpenAI({ apiKey: openaiKey });
    const companion = getCompanionById(companionId);

    // Build messages array
    const messages: Array<{ role: "system" | "user"; content: string }> = [
      {
        role: "system",
        content: companion.systemPrompt + buildContextString(context),
      },
    ];

    // Add conversation history (last 10 messages)
    if (history && history.length > 0) {
      const recentHistory = history.slice(-10).map((msg) => ({
        role: (msg.role === "assistant" ? "user" : "assistant") as "system" | "user",
        content: msg.content,
      }));
      messages.push(...recentHistory);
    }

    // Add user's current message
    messages.push({ role: "user", content: message });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 200,
      temperature: 0.9,
    });

    return response.choices[0]?.message?.content || getMockResponse(message, companionId);
  } catch (error) {
    console.error("OpenAI API error:", error);
    return getMockResponse(message, companionId);
  }
}

// POST - Send a message to the companion and get a response
export async function POST(request: NextRequest) {
  try {
    const body: CompanionChatRequest = await request.json();
    const { message, companionId, todayEntry, history = [] } = body;

    if (!message || !companionId) {
      return NextResponse.json(
        { success: false, error: "Message and companionId are required" },
        { status: 400 }
      );
    }

    // Generate user message ID
    const userMessageId = generateId();
    const timestamp = new Date().toISOString();

    // Get AI response
    const aiContent = await getCompanionResponse(
      message,
      companionId,
      todayEntry,
      history
    );

    // Create response messages
    const userMessage: ChatMessage = {
      id: userMessageId,
      role: "user",
      content: message,
      timestamp,
      companionId,
    };

    const aiMessage: ChatMessage = {
      id: generateId(),
      role: "assistant",
      content: aiContent,
      timestamp: new Date().toISOString(),
      companionId,
    };

    return NextResponse.json({
      success: true,
      data: {
        userMessage,
        aiMessage,
      },
    });
  } catch (error) {
    console.error("Companion chat error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to get companion response" },
      { status: 500 }
    );
  }
}
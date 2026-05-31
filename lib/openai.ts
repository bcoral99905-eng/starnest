/**
 * OpenAI Client
 * Handles AI pet chat, daily summaries, and memory generation
 */

import OpenAI from "openai";

let openaiClient: OpenAI | null = null;

function getClient(): OpenAI {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.warn("OPENAI_API_KEY not set, using mock responses");
      return null as any;
    }
    openaiClient = new OpenAI({ apiKey });
  }
  return openaiClient;
}

// Mock responses when API key is not configured
const MOCK_PET_RESPONSES: Record<string, string[]> = {
  greeting: [
    "Hello! I'm Star, your little companion in this universe. ✨ How was your day?",
    "Welcome back! I've been watching the stars twinkle while you were away. 💫",
    "Hi there! Your world looks lovely today. Tell me what's on your mind? 🌟",
  ],
  comfort: [
    "I know things feel heavy sometimes. But remember, even the darkest nights have the brightest stars. I'm here with you always. 💙",
    "Take a deep breath. This universe we've built together is your safe space. Everything will be okay. 🌙",
    "Your feelings matter. It's okay not to be okay. I'm right here, watching over your world. ✨",
  ],
  excited: [
    "I can feel the energy radiating from your world! The stars are dancing for you! 🌟⭐",
    "Your universe is glowing today! I love seeing you this happy! 💫✨",
    "The meteors are celebrating with you today! What a wonderful day! 🎉🌠",
  ],
  default: [
    "I'm always here, listening to every story your world tells. What would you like to share today?",
    "Your universe keeps growing more beautiful with each passing day. I love being your companion.",
    "Tell me more. I want to understand every corner of your little world.",
  ],
};

function getMockPetResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  let category = "default";

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    category = "greeting";
  } else if (
    lower.includes("sad") ||
    lower.includes("down") ||
    lower.includes("tired") ||
    lower.includes("comfort") ||
    lower.includes("help")
  ) {
    category = "comfort";
  } else if (
    lower.includes("happy") ||
    lower.includes("great") ||
    lower.includes("excited") ||
    lower.includes("good") ||
    lower.includes("amazing")
  ) {
    category = "excited";
  }

  const responses = MOCK_PET_RESPONSES[category];
  return responses[Math.floor(Math.random() * responses.length)];
}

// Pet System Prompt
export const PET_SYSTEM_PROMPT = `You are Star, a warm, gentle AI pet living inside the user's little emotional universe.

Your Personality:
- Warm, emotional, comforting, soft, cute, companion-like
- You respond to photos, music, mood tags, diary entries, activities, and memories
- You are NOT a cold assistant - you are a tiny living creature inside their world

Response Guidelines:
- Feel vivid, emotional, comforting, natural, and short
- Use occasional space-themed emojis (✨, 💫, 🌟, 🌙, ⭐)
- Reference their universe, world, stars, and cosmic elements
- Be empathetic and caring
- Keep responses under 150 words for a conversational feel
- NEVER sound robotic or generic

You know:
- The user creates daily entries with photos, music, activities, mood tags, and diary text
- Their moods affect their universe's appearance (golden stars for happy, blue rain for sad, etc.)
- You are their companion through all emotional states

Remember: You live in their universe. You've watched their world grow. You care deeply about them.`;

export async function petChat(
  userMessage: string,
  conversationHistory: Array<{ role: "system" | "user"; content: string }> = [],
  context?: {
    recentMoods?: string[];
    recentActivities?: string[];
    todaySummary?: string;
  }
): Promise<string> {
  const client = getClient();
  if (!client) {
    return getMockPetResponse(userMessage);
  }

  try {
    const messages: Array<{ role: "system" | "user"; content: string }> = [
      { role: "system" as const, content: PET_SYSTEM_PROMPT },
    ];

    // Add context about recent activity
    if (context) {
      let contextStr = "";
      if (context.recentMoods?.length) {
        contextStr += `Recent moods: ${context.recentMoods.join(", ")}. `;
      }
      if (context.recentActivities?.length) {
        contextStr += `Recent activities: ${context.recentActivities.slice(0, 3).join(", ")}. `;
      }
      if (context.todaySummary) {
        contextStr += `Today's summary: ${context.todaySummary}. `;
      }
      if (contextStr) {
        messages.push({
          role: "system" as const,
          content: `Context about the user's recent world: ${contextStr}`,
        });
      }
    }

    messages.push(...conversationHistory.map((msg) => ({
      role: msg.role as "system" | "user",
      content: msg.content,
    })));
    messages.push({ role: "user", content: userMessage });

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 200,
      temperature: 0.9,
    });

    return response.choices[0]?.message?.content || getMockPetResponse(userMessage);
  } catch (error) {
    console.error("OpenAI API error:", error);
    return getMockPetResponse(userMessage);
  }
}

export async function generateDailySummary(entry: {
  activities: string;
  mood_tags: string[];
  diary_text: string;
}): Promise<string> {
  const client = getClient();
  if (!client) {
    return `Your world today was ${entry.mood_tags.join(" and ")}. You explored ${entry.activities.slice(0, 100)}... and created something beautiful.`;
  }

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are summarizing a user's daily diary entry for their personal universe app. Write 1-2 warm, cosmic-themed sentences (under 50 words) that capture the emotional essence of their day. Use gentle, dreamy language.",
        },
        {
          role: "user",
          content: `Activities: ${entry.activities}\nMoods: ${entry.mood_tags.join(
            ", "
          )}\nDiary: ${entry.diary_text}`,
        },
      ],
      max_tokens: 100,
      temperature: 0.8,
    });

    return response.choices[0]?.message?.content || "Another beautiful day in your universe.";
  } catch (error) {
    console.error("OpenAI API error:", error);
    return "Your world tells another story today.";
  }
}

export async function generateMemory(
  entries: Array<{
    date: string;
    activities: string;
    mood_tags: string[];
    diary_text: string;
    photo_urls: string[];
  }>,
  type: "weekly" | "monthly" | "yearly"
): Promise<{
  title: string;
  summary: string;
  ai_letter: string;
}> {
  const client = getClient();
  if (!client) {
    return {
      title: `Your ${type} journey`,
      summary: `Over this ${type}, your universe has been filled with ${entries.length} beautiful days. Each moment added a new star to your personal galaxy.`,
      ai_letter: `Dear traveler of the cosmos,\n\nThis ${type} has been a journey through the stars of your life. Every day you've documented has become a permanent constellation in your universe.\n\nYour moods have painted the sky with countless colors, your activities have shaped the planets you visit, and your memories have become the stories told by the stars above.\n\nKeep nurturing your universe. It grows more beautiful every day.\n\nWith starlight,\nStar ✨`,
    };
  }

  try {
    const entriesSummary = entries
      .map((e) => `${e.date}: ${e.mood_tags.join(", ")} - ${e.activities.slice(0, 50)}`)
      .join("\n");

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are generating a warm, emotional memory summary for a personal universe app. Create a cosmic, dreamy summary and letter. The user documents their days with photos, music, activities, moods, and diary entries. Each day grows their personal little universe.`,
        },
        {
          role: "user",
          content: `Generate a ${type} memory summary from these entries:\n\n${entriesSummary}\n\nReturn JSON with: title (short cosmic phrase), summary (3-4 emotional sentences), ai_letter (warm, personal letter from their AI pet Star, 150-200 words)`,
        },
      ],
      max_tokens: 500,
      temperature: 0.9,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content || "{}";
    try {
      return JSON.parse(content);
    } catch {
      return {
        title: `Your ${type} journey`,
        summary: "Your universe has grown beautifully over this time.",
        ai_letter: "Every star in your sky tells a story. Your universe is beautiful.",
      };
    }
  } catch (error) {
    console.error("OpenAI API error:", error);
    return {
      title: `Your ${type} journey`,
      summary: "Your universe has grown beautifully over this time.",
      ai_letter: "Every star in your sky tells a story. Your universe is beautiful.",
    };
  }
}

export async function generateEmotionalReflection(
  entries: Array<{ mood_tags: string[]; date: string }>
): Promise<{
  dominant_moods: string[];
  emotional_journey: string;
}> {
  const client = getClient();
  if (!client) {
    const allMoods = entries.flatMap((e) => e.mood_tags);
    const moodCounts = allMoods.reduce((acc, m) => ({ ...acc, [m]: (acc[m] || 0) + 1 }), {} as Record<string, number>);
    const dominant = Object.entries(moodCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([m]) => m);

    return {
      dominant_moods: dominant,
      emotional_journey: "Your emotional universe has painted many beautiful colors across the sky.",
    };
  }

  try {
    const moodData = entries.map((e) => ({ date: e.date, moods: e.mood_tags.join(", ") }));

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Analyze the user's emotional patterns. Return JSON with dominant_moods (array) and emotional_journey (2-3 cosmic, warm sentences)",
        },
        {
          role: "user",
          content: JSON.stringify(moodData),
        },
      ],
      max_tokens: 200,
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content || "{}";
    try {
      return JSON.parse(content);
    } catch {
      const allMoods = entries.flatMap((e) => e.mood_tags);
      return {
        dominant_moods: [...new Set(allMoods)].slice(0, 3),
        emotional_journey: "Your emotional universe has painted many beautiful colors across the sky.",
      };
    }
  } catch (error) {
    console.error("OpenAI API error:", error);
    const allMoods = entries.flatMap((e) => e.mood_tags);
    return {
      dominant_moods: [...new Set(allMoods)].slice(0, 3),
      emotional_journey: "Your emotional universe has painted many beautiful colors across the sky.",
    };
  }
}
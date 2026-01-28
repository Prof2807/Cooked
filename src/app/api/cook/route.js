import { NextResponse } from 'next/server';
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Helper function to get Spotify Token
async function getSpotifyToken() {
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(
        process.env.SPOTIFY_CLIENT_ID + ':' + process.env.SPOTIFY_CLIENT_SECRET
      ).toString('base64')}`,
    },
    body: 'grant_type=client_credentials',
  });
  const data = await response.json();
  return data.access_token;
}

export async function POST(request) {
  try {
    const { playlistUrl, language = 'English' } = await request.json(); // Accept language

    // 1. Extract Playlist ID
    const playlistId = playlistUrl.split('playlist/')[1]?.split('?')[0];
    if (!playlistId) {
      return NextResponse.json({ error: "Invalid Playlist ID" }, { status: 400 });
    }

    // 2. Fetch tracks from Spotify
    const token = await getSpotifyToken();
    const spotifyRes = await fetch(
      `https://api.spotify.com/v1/playlists/${playlistId}/tracks?fields=items(track(name,artists(name)))&limit=15`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const playlistData = await spotifyRes.json();
    const trackList = playlistData.items
      .map(item => `${item.track.name} by ${item.track.artists.map(a => a.name).join(', ')}`)
      .join(", ");

    // 3. Generate the Roast with Groq
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are a savage music critic. You must deliver the roast in ${language} You 'cook' people based on their Spotify playlists. Use Gen-Z slang (cooked, mid, L taste, delulu) and also Use local slang and insults native to ${language}. Keep the roast short, punchy, and absolutely brutal. Make the roast 200 words try to roast on each song and overall`
        },
        {
          role: "user",
          content: `Here is my playlist: ${trackList}. Do your worst.`
        }
      ],
      model: "llama-3.3-70b-versatile",
    });

    const roast = chatCompletion.choices[0]?.message?.content || "Your taste is so bad I'm speechless.";

    // 4. Return the final result
    return NextResponse.json({ roast });

  } catch (err) {
    console.error("Cooking Error:", err);
    return NextResponse.json({ error: "Failed to cook this trash taste." }, { status: 500 });
  }
}
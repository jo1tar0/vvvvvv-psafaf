export async function POST(request) {
  const { name } = await request.json();
  
  const emojis = ["✨","🔥","💯","⚔",'💎','🌟',"🎨","⚡","💡","⚙","🎉","👑","🎮","🔮"];
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  
  return Response.json({ combine: randomEmoji });
}
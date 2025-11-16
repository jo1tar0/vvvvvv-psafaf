export async function POST(request) {
  const { name } = await request.json();
  
  // Name processing logic
  const processedName = name
    .replace(/[^\w\s]/g, ' ') // Remove special chars
    .replace(/\s+/g, ' ')     // Collapse multiple spaces
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  return Response.json({ name: processedName });
}
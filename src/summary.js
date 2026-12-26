import OpenAI from 'openai';

/** One sentence about a note, written by a model. */
export async function summarise(note, client = new OpenAI()) {
  const answer = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: `Summarise this note in one sentence: ${note.text}` }],
  });
  return answer.choices[0].message.content;
}

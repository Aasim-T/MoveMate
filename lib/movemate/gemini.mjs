const defaultModel = 'gemini-3.1-flash-lite';

export async function rankWithGemini(profile, choices, {
  apiKey = process.env.GEMINI_API_KEY,
  model = process.env.GEMINI_MODEL?.trim() || defaultModel,
  fetchImpl = fetch,
} = {}) {
  if (!apiKey?.trim()) return { mode: 'curated', fallbackReason: 'provider_not_configured' };

  const { reason, monthlyBudget, foodPreferences, transportPreferences, interests } = profile;
  const ids = new Set(choices.map(({ id }) => id));
  try {
    const response = await fetchImpl(
      'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent',
      {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey.trim() },
        redirect: 'error',
        signal: AbortSignal.timeout(7000),
        body: JSON.stringify({
          systemInstruction: { parts: [{
            text: 'Rank only supplied candidate IDs for a move to Bengaluru. Prefer the stated dietary, commute and leisure preferences. Use the supplied budget-flexible flags where appropriate. Keep all categories represented. Never infer a price or place detail. Return IDs only, most relevant first.',
          }] },
          contents: [{ role: 'user', parts: [{ text: JSON.stringify({
            preferences: { reason, monthlyBudget, foodPreferences, transportPreferences, interests },
            candidates: choices.map(({ id, category, tags, budgetFlexible = false }) => ({ id, category, tags, budgetFlexible })),
          }) }] }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 1024,
            responseFormat: { text: {
              mimeType: 'APPLICATION_JSON',
              schema: {
                type: 'object', required: ['ranked_ids'], properties: {
                  ranked_ids: {
                    type: 'array', minItems: 1, maxItems: ids.size, items: { type: 'string', enum: [...ids] },
                  },
                },
              },
            } },
          },
        }),
      },
    );
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error('Gemini returned an error');
    }
    const data = await response.json();
    const candidate = data.candidates?.[0];
    if (candidate?.finishReason !== 'STOP') throw new Error('Gemini response did not finish');
    const text = candidate.content?.parts?.filter((part) => !part.thought).map((part) => part.text ?? '').join('');
    const rankedIds = JSON.parse(text).ranked_ids;
    if (!Array.isArray(rankedIds) || !rankedIds.length || rankedIds.length > ids.size
      || new Set(rankedIds).size !== rankedIds.length || rankedIds.some((id) => !ids.has(id))) {
      throw new Error('Gemini returned invalid candidate IDs');
    }
    return { mode: 'gemini', rankedIds };
  } catch {
    return { mode: 'curated', fallbackReason: 'provider_unavailable' };
  }
}

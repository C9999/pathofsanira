const { authorizePlayer } = require('./_lib/google');

const OPENAI_URL = 'https://api.openai.com/v1/responses';
const DEFAULT_MODEL = 'gpt-6-luna';
const MAX_OUTPUT_TOKENS = 520;

function cleanText(value, maxLength = 500) {
  return String(value || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    await authorizePlayer(req.body?.credential);

    const cards = Array.isArray(req.body?.cards) ? req.body.cards.slice(0, 3) : [];
    if (cards.length !== 3 || cards.some(card => !card || !cleanText(card.name, 80))) {
      return res.status(400).json({ error: 'A tiragem precisa conter exatamente três cartas válidas.' });
    }

    const references = Array.isArray(req.body?.references)
      ? req.body.references.slice(0, 3).map(text => cleanText(text, 900)).filter(Boolean)
      : [];
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'A geração por IA ainda não está configurada.' });
    }

    const cardSummary = cards.map((card, index) =>
      (index + 1) + '. ' + cleanText(card.name, 80) +
      (card.description ? ' — ' + cleanText(card.description, 220) : '')
    ).join('\n');

    const instructions = [
      'Você escreve a interpretação de Tarot do jogo Path of Sanira, em português brasileiro.',
      'Crie uma leitura profunda e original que una as três cartas em uma única narrativa coerente; não escreva três significados isolados.',
      'Considere a ordem das cartas como uma sequência narrativa: origem/tensão, desenvolvimento e integração/desfecho, sem tratar isso como previsão determinista.',
      'Use as referências como âncoras simbólicas para os arcanos, mas não copie frases delas. As descrições de poder do jogo são contexto secundário, não o significado principal das cartas.',
      'A leitura deve ter aproximadamente 130 a 190 palavras, em 2 a 3 parágrafos curtos, com linguagem mística, sensível, contemplativa e literária.',
      'Conecte imagens, contrastes e transformações entre as cartas. Termine com uma reflexão significativa para acompanhar a personagem após a meditação interrompida.',
      'Não mencione inteligência artificial, API, JSON, jogo ou que está gerando uma resposta. Não invente fatos sobre a vida real do jogador nem afirme prever o futuro.'
    ].join(' ');

    const input = [
      'As três cartas sorteadas, na ordem em que apareceram:',
      cardSummary,
      '',
      'Mensagens de referência da combinação atual (use apenas como base simbólica; não reproduza):',
      references.map((value, index) => (index + 1) + '. ' + value).join('\n')
    ].join('\n');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);
    let response;
    try {
      response = await fetch(OPENAI_URL, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Authorization: 'Bearer ' + process.env.OPENAI_API_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || DEFAULT_MODEL,
          instructions,
          input,
          max_output_tokens: MAX_OUTPUT_TOKENS,
          store: false
        })
      });
    } finally {
      clearTimeout(timeout);
    }

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('[Path of Sanira IA] OpenAI respondeu com status', response.status);
      return res.status(503).json({ error: 'A interpretação por IA está temporariamente indisponível.' });
    }

    const outputText = (payload.output || [])
      .filter(item => item.type === 'message')
      .flatMap(item => item.content || [])
      .filter(item => item.type === 'output_text')
      .map(item => item.text || '')
      .join('\n\n')
      .trim();

    if (!outputText) {
      return res.status(503).json({ error: 'A IA não retornou uma interpretação válida.' });
    }

    return res.status(200).json({ interpretation: outputText });
  } catch (error) {
    if (error.name === 'AbortError') {
      return res.status(503).json({ error: 'A interpretação por IA demorou além do esperado.' });
    }
    const status = error.statusCode || 500;
    if (status >= 500) console.error('[Path of Sanira IA]', error);
    return res.status(status).json({
      error: status >= 500 ? 'A interpretação por IA está temporariamente indisponível.' : error.message
    });
  }
};

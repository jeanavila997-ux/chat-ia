// providers/typesafe.js — TypeSafe Jev (System One) API
// API não é OpenAI-compatible; usa endpoint /system_one com estrutura própria.

export const id = "typesafe";
export const label = "TypeSafe Jev (System One)";

export async function streamChat(payload, cfg) {
  // TypeSafe não suporta streaming de chat padrão; este provider serve para listar modelos.
  // Para uso visual (imagens + Choice/Noul/Box), use a rota /llm/typesafe/visual (multipart).
  return new Response(JSON.stringify({
    error: "TypeSafe Jev não é um chat LLM. Use a rota visual /llm/typesafe/visual para análise de imagens.",
    suggestion: "POST multipart com image + questions (Choice/Noul/Box) para api.typesafe.ai/v1/system_one"
  }), {
    status: 400,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

export async function listModels(cfg) {
  return cfg.models || ["jev-1.14.0", "jev-preview"];
}
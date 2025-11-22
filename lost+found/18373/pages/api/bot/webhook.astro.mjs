globalThis.process ??= {}; globalThis.process.env ??= {};
import { c as createBot, w as webhookCallback } from '../../../chunks/bot_BZUc7EgX.mjs';
export { r as renderers } from '../../../chunks/_@astro-renderers_C4SBRvrT.mjs';

const POST = async ({ request, locals }) => {
  const token = locals?.runtime?.env?.TELEGRAM_BOT_TOKEN || undefined                                  ;
  if (!token) {
    return new Response(JSON.stringify({ error: "Bot token not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const bot = createBot(token);
    const callback = webhookCallback(bot, "std/http");
    return await callback(request);
  } catch (error) {
    console.error("Webhook error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

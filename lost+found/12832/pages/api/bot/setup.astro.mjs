globalThis.process ??= {}; globalThis.process.env ??= {};
import { c as createBot } from '../../../chunks/bot_BZUc7EgX.mjs';
import { b as baseUrl } from '../../../chunks/base-url_CGrV1V67.mjs';
export { r as renderers } from '../../../chunks/_@astro-renderers_C4SBRvrT.mjs';

const GET = async ({ url, locals }) => {
  const token = locals?.runtime?.env?.TELEGRAM_BOT_TOKEN || undefined                                  ;
  if (!token) {
    return new Response(JSON.stringify({ error: "Bot token not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const bot = createBot(token);
    const webhookUrl = `${url.origin}${baseUrl}/api/bot/webhook`;
    await bot.api.setWebhook(webhookUrl);
    return new Response(JSON.stringify({
      success: true,
      webhookUrl,
      message: "Webhook установлен успешно"
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Setup error:", error);
    return new Response(JSON.stringify({
      error: "Ошибка установки webhook",
      details: error instanceof Error ? error.message : "Unknown error"
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
const DELETE = async ({ locals }) => {
  const token = locals?.runtime?.env?.TELEGRAM_BOT_TOKEN || undefined                                  ;
  if (!token) {
    return new Response(JSON.stringify({ error: "Bot token not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const bot = createBot(token);
    await bot.api.deleteWebhook();
    return new Response(JSON.stringify({
      success: true,
      message: "Webhook удален успешно"
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Delete webhook error:", error);
    return new Response(JSON.stringify({
      error: "Ошибка удаления webhook",
      details: error instanceof Error ? error.message : "Unknown error"
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  DELETE,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

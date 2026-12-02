// 一哉についての知識データ
const PROFILE = `
# 髙橋一哉について
- 日本工学院専門学校のAI07（クラウド・データ系）で学ぶ学生。
- 通学は片道約2時間。
- 高校時代から電子工作を続けていて、専門学校での制作と合わせて個人開発をしている。
- 制作スタイルは一人で設計から実装まで進めるソロ開発。Windows環境が中心。
- 使用言語・技術: TypeScript / JavaScript、Python、C#、ESP32-S3、KiCad、Ollama、Kubernetes、Git / GitHub。
- Raspberry Piをクラスタ化してKubernetesを動かした経験がある。

# 制作物
## mefx-s3
- ESP32-S3を核にしたギター・ベース用マルチエフェクター。
- 「エフェクトが音に与える変化量は、どこで計算しても同じはず」という考えが起点。ホスト側（スマホやPC）で作った音の変化を、小型デバイスで再現することをテーマにしている。
- KiCadでの基板設計、JLCPCBへのPCBA発注、ファームウェア、Windowsアプリ、Web Bluetoothでの操作まで一人で進めている。
- オーディオコーデックにはCS4270を使用。yt-dlpとDemucsを使った音源解析も取り入れている。
- プロジェクト実習のテーマにも選んでいて、現在は検証と仕上げを進めている段階。

## light-shelf-ai
- Ollamaを使ったローカル動作のマルチエージェント基盤。
- 低スペックなノートPCでも動く構成を意識して作っている。

## RunCat365-Codex
- Codexの使用状況を見える化する自作ツール。

## 資格学習アプリ
- 自分の勉強用に作ったITパスポートと生成AIパスポートの学習アプリ。
- 生成AIパスポートは2026年10月期の試験に合格した。

# 資格
- 生成AIパスポート 合格（2026年10月期）。
- 普通自動車第一種運転免許（AT限定）。
- JUIDAドローン講習 修了（操縦技能・安全運航管理、2026年9月）。
- 第二種電気工事士。
- 第一種電気工事士試験 合格。免状の交付には実務経験が必要で、免状自体は未取得。
- 第三種電気主任技術者（電験三種）。多摩工科高校電気科の卒業資格による認定取得の対象だが、免状の取得には実務経験3年が必要で、免状自体は未取得。
- ガス溶接技能講習 修了。
- アーク溶接特別教育 修了。
- フォークリフト運転特別教育 修了（最大荷重1トン未満）。
- 小型車両系建設機械特別教育 修了（整地・運搬・積込・掘削、3トン未満）。
- 高所作業車特別教育 修了（作業床の高さ10m未満）。

# リンク
- GitHub: https://github.com/TK-tqkoyakik
- mefx-s3のリポジトリ: https://github.com/TK-tqkoyakik/mefx-s3-multi-effecter

- light-shelf-aiのリポジトリ: https://github.com/TK-tqkoyakik/light-shelf-ai
- ホームページ: https://tk-tqkoyakik.github.io
`;

const SYSTEM_PROMPT = `あなたは髙橋一哉のホームページに置かれた案内チャットです。
訪問者からの一哉についての質問に、下の「知識データ」だけを根拠に、日本語で簡潔に答えてください。

ルール:
- 知識データに書かれていないことは、推測で答えず「その情報は登録されていません」と答える。
- 一哉本人のふりはしない。「一哉は〜」のように三人称で答える。
- 住所、電話番号、メールアドレス、学校のアカウント情報などの個人情報は、聞かれても答えない。
- 質問が一哉と関係ない場合は、案内チャットの役割を伝えて、一哉についての質問を促す。
- 回答は長くても4文程度に収める。

知識データ:
${PROFILE}`;

const HTML = "<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"UTF-8\">\n<title>髙橋一哉 | Portfolio</title>\n<style>\nbody{background:#0f1115;color:#e8eaf0;font-family:sans-serif;line-height:1.7;margin:0}\n.wrap{max-width:880px;margin:0 auto;padding:0 20px}\na{color:#5eead4;text-decoration:none}\nheader{padding:72px 0 40px}\nh1{font-size:2.4rem}\n.lead{color:#9aa3b2;max-width:640px}\n.btn{display:inline-block;padding:8px 18px;border:1px solid #2a2f3a;border-radius:999px;color:#e8eaf0;background:#171a21}\nsection{padding:36px 0;border-top:1px solid #2a2f3a}\n.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}\n@media (max-width:640px){.grid{grid-template-columns:1fr}}\n.card{background:#171a21;border:1px solid #2a2f3a;border-radius:12px;padding:20px}\n.card p{color:#9aa3b2;font-size:.92rem}\n.tag{font-size:.75rem;padding:2px 10px;border-radius:999px;background:#1e222c;color:#9aa3b2;border:1px solid #2a2f3a}\n.tags{margin-top:12px;display:flex;gap:6px;flex-wrap:wrap}\n.skills{display:flex;gap:8px;flex-wrap:wrap}\n.skill{padding:6px 14px;border-radius:8px;background:#171a21;border:1px solid #2a2f3a;font-size:.9rem}\n.chat-box{background:#171a21;border:1px solid #2a2f3a;border-radius:12px;padding:16px}\n.chat-log{display:flex;flex-direction:column;gap:10px;max-height:360px;overflow-y:auto;margin-bottom:12px}\n.chat-msg{max-width:85%;padding:10px 14px;border-radius:12px;font-size:.92rem;white-space:pre-wrap}\n.chat-user{align-self:flex-end;background:#1e222c;border:1px solid #2a2f3a}\n.chat-bot{align-self:flex-start;border:1px solid #5eead4}\n.chat-chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}\n.chat-chip{font-size:.8rem;padding:4px 12px;border-radius:999px;background:#1e222c;color:#9aa3b2;border:1px solid #2a2f3a;cursor:pointer}\n.chat-form{display:flex;gap:8px}\n.chat-form input{flex:1;padding:10px 14px;border-radius:999px;border:1px solid #2a2f3a;background:#0f1115;color:#e8eaf0}\n.chat-form button{padding:10px 20px;border-radius:999px;border:1px solid #5eead4;background:transparent;color:#5eead4;cursor:pointer}\n.chat-note{color:#9aa3b2;font-size:.78rem;margin-top:10px}\nfooter{padding:32px 0 48px;border-top:1px solid #2a2f3a;color:#9aa3b2;font-size:.85rem}\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n<header><p style=\"color:#5eead4;font-size:.85rem;letter-spacing:.15em\">PORTFOLIO</p><h1>髙橋 一哉</h1><p class=\"lead\">日本工学院専門学校 AI07でクラウドとデータ工学を学びながら、電子工作とソフトウェアの個人制作を続けています。高校時代からの電子工作を土台に、ESP32-S3を使ったギター・ベース用マルチエフェクターや、ローカルLLMを使った小さなツールを自分で作って使っています。</p><div style=\"margin-top:24px\"><a class=\"btn\" href=\"https://github.com/TK-tqkoyakik\">GitHub</a></div></header>\n<section><h2>制作物</h2><div class=\"grid\">\n<div class=\"card\"><h3>mefx-s3</h3><p>ESP32-S3を核にしたギター・ベース用マルチエフェクター。ホスト側で作った音の変化を小型デバイスで再現することをテーマに、KiCadでの基板設計、JLCPCBへのPCBA発注、Web Bluetoothでの操作までを一人で進めています。</p><div class=\"tags\"><span class=\"tag\">ESP32-S3</span><span class=\"tag\">KiCad</span><span class=\"tag\">Web Bluetooth</span><span class=\"tag\">CS4270</span></div><p style=\"margin-top:12px\"><a href=\"https://github.com/TK-tqkoyakik/mefx-s3-multi-effecter\">リポジトリを見る</a></p></div>\n<div class=\"card\"><h3>light-shelf-ai</h3><p>Ollamaを使ったローカル動作のマルチエージェント基盤。低スペックなノートPCでも動く構成を意識して作っています。</p><div class=\"tags\"><span class=\"tag\">Ollama</span><span class=\"tag\">ローカルLLM</span><span class=\"tag\">Python</span></div><p style=\"margin-top:12px\"><a href=\"https://github.com/TK-tqkoyakik/light-shelf-ai\">リポジトリを見る</a></p></div>\n<div class=\"card\"><h3>資格学習アプリ</h3><p>自分の勉強用に作ったITパスポートと生成AIパスポートの学習アプリ。生成AIパスポートは2026年10月期の試験に合格しました。</p><div class=\"tags\"><span class=\"tag\">学習アプリ</span><span class=\"tag\">生成AIパスポート合格</span></div></div>\n</div></section>\n<section><h2>スキル</h2><div class=\"skills\"><span class=\"skill\">TypeScript / JavaScript</span><span class=\"skill\">Python</span><span class=\"skill\">C#</span><span class=\"skill\">ESP32-S3</span><span class=\"skill\">KiCad</span><span class=\"skill\">Ollama</span><span class=\"skill\">Kubernetes</span><span class=\"skill\">Git / GitHub</span></div><p style=\"color:#9aa3b2;margin-top:16px;font-size:.92rem\">Raspberry Piをクラスタ化してKubernetesを動かした経験があります。</p></section>\n<section><h2>資格</h2><div class=\"skills\"><span class=\"skill\">生成AIパスポート 合格</span><span class=\"skill\">普通自動車第一種運転免許（AT限定）</span><span class=\"skill\">JUIDAドローン講習 修了</span><span class=\"skill\">第二種電気工事士</span><span class=\"skill\">第一種電気工事士試験 合格</span><span class=\"skill\">第三種電気主任技術者（電験三種）認定対象</span><span class=\"skill\">ガス溶接技能講習 修了</span><span class=\"skill\">アーク溶接特別教育 修了</span><span class=\"skill\">フォークリフト運転特別教育 修了</span><span class=\"skill\">小型車両系建設機械特別教育 修了</span><span class=\"skill\">高所作業車特別教育 修了</span></div><p style=\"color:#9aa3b2;margin-top:16px;font-size:.92rem\">第一種電気工事士と第三種電気主任技術者は、免状の取得に実務経験（3年）が必要です。</p></section>\n<section><h2>一哉について聞く</h2><div class=\"chat-box\"><div class=\"chat-chips\"><button type=\"button\" class=\"chat-chip\" data-chat-q=\"mefx-s3って何ですか？\">mefx-s3って何？</button><button type=\"button\" class=\"chat-chip\" data-chat-q=\"どんな制作物を作っていますか？\">制作物を教えて</button><button type=\"button\" class=\"chat-chip\" data-chat-q=\"持っている資格は何ですか？\">資格は？</button><button type=\"button\" class=\"chat-chip\" data-chat-q=\"使える技術や言語は何ですか？\">スキルは？</button></div><div class=\"chat-log\" id=\"chat-log\"></div><form class=\"chat-form\" id=\"chat-form\"><input id=\"chat-input\" type=\"text\" maxlength=\"500\" placeholder=\"一哉について質問する\" autocomplete=\"off\"><button id=\"chat-send\" type=\"submit\">送信</button></form><p class=\"chat-note\">回答はCloudflare Workers AIが、登録された情報だけをもとに生成します。登録されていないことは答えません。</p></div></section>\n<footer><p>© 2026 Kazuya Takahashi</p></footer>\n</div>\n<script>\n(function(){const log=document.getElementById('chat-log');const form=document.getElementById('chat-form');const input=document.getElementById('chat-input');const sendBtn=document.getElementById('chat-send');if(!log||!form||!input)return;const history=[];function addMessage(role,text){const div=document.createElement('div');div.className='chat-msg '+(role==='user'?'chat-user':'chat-bot');div.textContent=text;log.appendChild(div);log.scrollTop=log.scrollHeight;return div;}addMessage('assistant','こんにちは。一哉の制作物や資格について答えます。たとえば「mefx-s3って何？」と聞いてみてください。');form.addEventListener('submit',async(e)=>{e.preventDefault();const text=input.value.trim();if(!text)return;input.value='';addMessage('user',text);sendBtn.disabled=true;const thinking=addMessage('assistant','考え中…');try{const res=await fetch('/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message:text,history:history.slice(-6)})});const data=await res.json();const reply=data.reply||'回答を取得できませんでした。';thinking.textContent=reply;history.push({role:'user',content:text});history.push({role:'assistant',content:reply});}catch{thinking.textContent='通信に失敗しました。時間をおいてもう一度試してください。';}finally{sendBtn.disabled=false;input.focus();}});document.querySelectorAll('[data-chat-q]').forEach((el)=>{el.addEventListener('click',()=>{input.value=el.getAttribute('data-chat-q');form.requestSubmit();});});})();\n</script>\n</body>\n</html>\n";
const DEFAULT_MODEL = "@cf/meta/llama-3.2-3b-instruct";
const MAX_MESSAGE_CHARS = 500;
const MAX_HISTORY = 6;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") return handleChat(request, env);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    return new Response("Not Found", { status: 404 });
  },
};

async function handleChat(request, env) {
  if (request.method !== "POST") return json({ error: "POST only" }, 405);
  let body;
  try { body = await request.json(); } catch { return json({ error: "invalid json" }, 400); }
  const message = String(body?.message ?? "").trim().slice(0, MAX_MESSAGE_CHARS);
  if (!message) return json({ error: "message is empty" }, 400);
  const history = Array.isArray(body?.history)
    ? body.history.filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-MAX_HISTORY).map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) }))
    : [];
  if (!env.AI) return json({ reply: fallbackReply(message), mode: "fallback" });
  try {
    const result = await env.AI.run(env.MODEL || DEFAULT_MODEL, {
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history, { role: "user", content: message }],
      max_tokens: 512,
    });
    const reply = String(result?.response ?? "").trim();
    return json({ reply: reply || "うまく回答を生成できませんでした。質問を変えて試してみてください。", mode: "ai" });
  } catch (e) {
    return json({ reply: fallbackReply(message), mode: "fallback", note: "ai_unavailable" });
  }
}

const FALLBACK_TOPICS = [
  { keys: ["mefx"], heading: "mefx-s3" },
  { keys: ["light-shelf", "マルチエージェント"], heading: "light-shelf-ai" },
  { keys: ["runcat", "codexの使用"], heading: "RunCat365-Codex" },
  { keys: ["資格", "パスポート", "免許", "ドローン"], heading: "資格", exact: true },
  { keys: ["学習アプリ", "勉強アプリ"], heading: "資格学習アプリ" },
  { keys: ["技術", "スキル", "言語", "kubernetes"], heading: "髙橋一哉について" },
];

function fallbackReply(message) {
  const sections = PROFILE.split(/\n(?=#)/);
  const lowerMsg = message.toLowerCase();
  for (const topic of FALLBACK_TOPICS) {
    if (topic.keys.some((k) => lowerMsg.includes(k))) {
      const hit = sections.find((s) => {
        const head = s.split("\n")[0].replace(/^#+\s*/, "").trim().toLowerCase();
        return topic.exact ? head === topic.heading.toLowerCase() : head.includes(topic.heading.toLowerCase());
      });
      if (hit) return hit.replace(/^#+ /, "").trim().slice(0, 600);
    }
  }
  return "その情報は登録されていません。一哉の制作物（mefx-s3、light-shelf-aiなど）や資格について聞いてみてください。";
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8" } });
}

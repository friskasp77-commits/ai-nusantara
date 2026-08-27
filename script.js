const chat = document.getElementById("chat");
const form = document.getElementById("chatForm");
const promptBox = document.getElementById("prompt");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");

function addMessage(text, role) {
  const row = document.createElement("div");
  row.className = "message " + role;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.appendChild(bubble);
  chat.appendChild(row);
  chat.scrollTop = chat.scrollHeight;
  return bubble;
}

function demoAnswer(text) {
  const q = text.toLowerCase();
  if (q.includes("tata surya") || q.includes("planet")) {
    return "Tata Surya terdiri dari Matahari dan delapan planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus. 🌞🪐";
  }
  if (q.includes("cerita") || q.includes("dongeng")) {
    return "Tentu! Saya bisa membantu membuat cerita anak yang lucu, edukatif, dan penuh petualangan. ✨";
  }
  if (q.includes("konten") || q.includes("ide")) {
    return "Contoh ide: “Mengapa Pelangi Muncul Setelah Hujan?”, “Bagaimana Biji Menjadi Pohon?”, dan “Mengapa Dinosaurus Punah?”. 🌈🌱🦖";
  }
  return "Halo! Pesanmu sudah diterima. Ini masih mode demo. Setelah backend/API AI dihubungkan, website ini bisa menghasilkan jawaban AI sungguhan.";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = promptBox.value.trim();
  if (!text) return;
  addMessage(text, "user");
  promptBox.value = "";
  sendBtn.disabled = true;
  setTimeout(() => {
    addMessage(demoAnswer(text), "ai");
    sendBtn.disabled = false;
    promptBox.focus();
  }, 500);
});

promptBox.addEventListener("input", () => {
  promptBox.style.height = "auto";
  promptBox.style.height = Math.min(promptBox.scrollHeight, 130) + "px";
});

document.querySelectorAll(".suggestions button").forEach(btn => {
  btn.addEventListener("click", () => {
    promptBox.value = btn.textContent;
    form.requestSubmit();
  });
});

clearBtn.addEventListener("click", () => {
  chat.innerHTML = '<div class="welcome"><div class="welcome-icon">✨</div><h2>Halo! Saya AI Nusantara</h2><p>Tanyakan apa saja. Website ini siap dihubungkan ke API AI sungguhan.</p></div>';
});

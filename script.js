(() => {
  "use strict";

  // ✅ Troque aqui pelo seu WhatsApp (somente números)
  // Exemplo: 5511999999999
  const WHATSAPP_NUMBER = "5519987312959";

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const btnWhats = document.getElementById("btnWhats");
  const form = document.getElementById("leadForm");
  const btnEnviar = document.getElementById("btnEnviar");

  // Máscara simples de telefone BR (sem libs)
  const tel = document.getElementById("telefone");
  if (tel) {
    tel.addEventListener("input", () => {
      let v = tel.value.replace(/\D/g, "").slice(0, 11);

      // (DD) 9XXXX-XXXX ou (DD) XXXX-XXXX
      if (v.length <= 10) {
        v = v.replace(/^(\d{2})(\d)/, "($1) $2");
        v = v.replace(/(\d{4})(\d)/, "$1-$2");
      } else {
        v = v.replace(/^(\d{2})(\d)/, "($1) $2");
        v = v.replace(/(\d{5})(\d)/, "$1-$2");
      }
      tel.value = v;
    });
  }

  function buildWhatsLink(messageText) {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    const text = encodeURIComponent(messageText);
    return `${base}?text=${text}`;
  }

  function setWhatsButtonDefault() {
    const msg = "Olá! Quero um orçamento para limpeza (estofados/vidros/box).";
    const link = buildWhatsLink(msg);
    if (btnWhats) btnWhats.href = link;
  }

  setWhatsButtonDefault();

  function showToast() {
    const toastEl = document.getElementById("toastOk");
    if (!toastEl || !window.bootstrap) return;
    const t = new bootstrap.Toast(toastEl, { delay: 3500 });
    t.show();
  }

  // Validação Bootstrap + abrir WhatsApp com mensagem montada
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();

      // validação HTML5
      const nome = document.getElementById("nome");
      const telefone = document.getElementById("telefone");
      const servico = document.getElementById("servico");
      const regiao = document.getElementById("regiao");
      const mensagem = document.getElementById("mensagem");

      const phoneDigits = (telefone?.value || "").replace(/\D/g, "");
      const phoneOk = phoneDigits.length === 10 || phoneDigits.length === 11;

      if (telefone) {
        if (!phoneOk) telefone.setCustomValidity("invalid");
        else telefone.setCustomValidity("");
      }

      if (!form.checkValidity() || !phoneOk) {
        form.classList.add("was-validated");
        return;
      }

      const parts = [
        "Olá! Quero um orçamento 😊",
        "",
        `• Nome: ${nome.value.trim()}`,
        `• WhatsApp: ${telefone.value.trim()}`,
        `• Serviço: ${servico.value}`,
        `• Região: ${regiao.value.trim()}`
      ];

      const extra = (mensagem?.value || "").trim();
      if (extra) {
        parts.push(`• Detalhes: ${extra}`);
      }

      parts.push("", "Pode me passar valores e disponibilidade?");

      const finalMessage = parts.join("\n");
      const link = buildWhatsLink(finalMessage);

      // UX: trava o botão rapidinho
      if (btnEnviar) {
        btnEnviar.disabled = true;
        btnEnviar.innerHTML = `<span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Enviando...`;
      }

      showToast();

      // pequena pausa pra UX (sem “delay” grande)
      setTimeout(() => {
        window.open(link, "_blank", "noopener,noreferrer");
        // restaura botão
        if (btnEnviar) {
          btnEnviar.disabled = false;
          btnEnviar.innerHTML = `<i class="bi bi-send"></i> Enviar e abrir WhatsApp`;
        }
        // limpa detalhes (opcional)
        if (mensagem) mensagem.value = "";
      }, 300);
    });
  }
})();
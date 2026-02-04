document.getElementById('year').textContent = new Date().getFullYear();

const WHATSAPP_NUMBER = "5511999999999";

function openWhatsApp() {
  const msg = encodeURIComponent("Olá! Gostaria de solicitar orçamento.");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
}

function sendForm(e) {
  e.preventDefault();

  const f = e.target;
  const msg = encodeURIComponent(
    `Olá, sou ${f.nome.value}.\nData: ${f.data.value}\nEmail: ${f.email.value}\nMensagem: ${f.mensagem.value}`
  );

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
}

/* MENU FLUTUANTE */
function toggleMenu() {
  const menu = document.getElementById("fabOptions");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

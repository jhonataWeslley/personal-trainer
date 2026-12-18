// TROQUE pelo WhatsApp do Ricardo: 55 + DDD + número, só dígitos
const WHATSAPP = "5500000000000";
const link = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

document.querySelectorAll(".zap").forEach(a => {
  const plano = a.dataset.plano;
  a.href = link(plano ? `Olá, Ricardo! Tenho interesse em: ${plano}.` : "Olá, Ricardo! Quero saber mais sobre os treinos.");
  a.target = "_blank";
  a.rel = "noopener";
});

const menu = document.getElementById("menu"), nav = document.getElementById("nav");
const alternar = abrir => {
  nav.classList.toggle("aberto", abrir);
  menu.setAttribute("aria-expanded", abrir);
};
menu.onclick = () => alternar(!nav.classList.contains("aberto"));
nav.onclick = () => alternar(false);

document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  const { nome, objetivo } = e.target.elements;
  window.open(link(`Olá, Ricardo! Meu nome é ${nome.value}. Meu objetivo: ${objetivo.value}.`), "_blank");
};
document.getElementById("ano").textContent = new Date().getFullYear();

// Animação de entrada ao rolar
const io = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("ok"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("ok"));

// Calculadora de IMC
document.getElementById("calc").onsubmit = e => {
  e.preventDefault();
  const { peso, altura } = e.target.elements;
  const m = altura.value / 100, imc = peso.value / (m * m);
  const faixa = imc < 18.5 ? "abaixo do peso" : imc < 25 ? "peso normal" : imc < 30 ? "sobrepeso" : "obesidade";
  const valor = imc.toFixed(1).replace(".", ",");
  const r = document.getElementById("res");
  r.hidden = false;
  r.innerHTML = `<b>Seu IMC: ${valor}</b> (${faixa}).<br>O IMC é só uma referência. Na avaliação, o Ricardo analisa o seu caso completo.<a class="btn zap">Quero meu plano de treino</a>`;
  const a = r.querySelector("a");
  a.href = link(`Olá, Ricardo! Calculei meu IMC (${valor}, ${faixa}) e quero montar meu plano de treino.`);
  a.target = "_blank"; a.rel = "noopener";
};

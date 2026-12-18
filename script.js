// 1) คำทักทายตามช่วงเวลา
const hour = new Date().getHours();
const greet = hour < 12 ? "สวัสดีตอนเช้าค่ะ" : hour < 17 ? "สวัสดีตอนบ่ายค่ะ" : "สวัสดีตอนเย็นค่ะ";
document.getElementById("greeting").textContent = greet;

// 2) ปีใน footer
document.getElementById("year").textContent = new Date().getFullYear();

// 3) สลับโหมดสว่าง/มืด (จำค่าที่เลือกไว้)
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "เปลี่ยนเป็นโหมดสว่าง" : "เปลี่ยนเป็นโหมดมืด";
}
let saved = "light";
try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
applyTheme(saved);
themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// 4) ไฮไลต์เมนูตามส่วนที่กำลังอ่าน
const links = document.querySelectorAll(".nav a[href^='#']");
const sections = [...links].map(a => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach(s => spy.observe(s));

// 5) แถบทักษะเลื่อนขึ้นเมื่อเห็นบนหน้าจอ
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + "%";
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll(".bar span").forEach(b => barObserver.observe(b));

const form = document.getElementById("contactForm");

// กติกาตรวจสอบของแต่ละช่อง: คืนค่า true เมื่อข้อมูลถูกต้อง
const rules = {
  name:    v => v.trim().length > 0,
  email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  phone:   v => /^0\d{9}$/.test(v.trim()),
  subject: v => v.trim().length > 0,
  message: v => v.trim().length > 0
};

function checkField(id) {
  const input = document.getElementById(id);
  const ok = rules[id](input.value);
  input.closest(".field").classList.toggle("invalid", !ok);
  input.setAttribute("aria-invalid", String(!ok));
  return ok;
}

// ตรวจซ้ำทันทีเมื่อผู้ใช้แก้ไขช่องที่ผิดอยู่
Object.keys(rules).forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener("input", () => {
    if (input.closest(".field").classList.contains("invalid")) checkField(id);
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();

  // ตรวจทุกช่อง (ไม่หยุดที่ช่องแรกที่ผิด เพื่อให้เห็นข้อผิดพลาดครบ)
  const results = Object.keys(rules).map(checkField);
  const allValid = results.every(Boolean);

  if (allValid) {
    alert("ส่งข้อความเสร็จสิ้น");
    form.reset();
  } else {
    const firstInvalid = form.querySelector(".invalid input, .invalid textarea");
    if (firstInvalid) firstInvalid.focus();
  }
});

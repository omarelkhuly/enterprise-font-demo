const langBtn = document.getElementById("langToggle");
const themeBtn = document.getElementById("themeToggle");

let currentLang = "en";

langBtn.onclick = () => {
    currentLang = currentLang === "en" ? "ar" : "en";
    document.body.classList.toggle("ar");

    document.querySelectorAll("[data-en]").forEach(el => {
        el.textContent = el.dataset[currentLang];
    });

    langBtn.textContent = currentLang === "en" ? "AR" : "EN";
};

themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
};
// ===== الانتقال بين الصفحات =====
const goExplanation = document.getElementById("goExplanation");
if(goExplanation){
    goExplanation.addEventListener("click", () => {
        window.location.href = "explanation.html";
    });
}

const backHome = document.getElementById("backHome");
if(backHome){
    backHome.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}
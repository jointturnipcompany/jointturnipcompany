
const languageButton = document.getElementById("language-button");

let currentLanguage = "ja";

function changeLanguage() {
    currentLanguage = currentLanguage === "ja" ? "en" : "ja";

    document.documentElement.lang = currentLanguage;

    languageButton.textContent =
        currentLanguage === "ja" ? "EN" : "JP";

    document.querySelectorAll("[data-ja][data-en]").forEach(element => {
        element.innerHTML = element.dataset[currentLanguage];
    });
}

if (languageButton) {
    languageButton.addEventListener("click", changeLanguage);
}

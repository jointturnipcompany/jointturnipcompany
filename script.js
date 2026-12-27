
const languageButton = document.getElementById("language-button");

let currentLanguage = "ja";

// 言語を切り替える
function changeLanguage() {

    currentLanguage = currentLanguage === "ja" ? "en" : "ja";

    // HTMLの言語設定を変更
    document.documentElement.lang = currentLanguage;

    // 言語切り替えボタン
    languageButton.textContent =
        currentLanguage === "ja" ? "EN" : "JP";

    // data-ja / data-en の内容を反映
    document.querySelectorAll("[data-ja][data-en]").forEach(element => {

        const text = element.dataset[currentLanguage];

        element.innerHTML = text;

    });
}

// ボタンをクリックしたときに切り替える
languageButton.addEventListener("click", changeLanguage);

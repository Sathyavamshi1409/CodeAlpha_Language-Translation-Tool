async function translateText() {

    const inputText = document.getElementById("inputText").value;

    const sourceLang = document.getElementById("sourceLang").value;

    const targetLang = document.getElementById("targetLang").value;

    const outputText = document.getElementById("outputText");

    if (inputText.trim() === "") {
        alert("Please enter text");
        return;
    }

    try {

        const url =
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(inputText)}`;

        const response = await fetch(url);

        const data = await response.json();

        outputText.value = data[0][0][0];

    } catch (error) {

        console.log(error);

        alert("Translation failed");

    }
}

function copyText() {

    const outputText = document.getElementById("outputText");

    navigator.clipboard.writeText(outputText.value);

    alert("Copied!");
}

function speakText() {

    const text = document.getElementById("outputText").value;

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = document.getElementById("targetLang").value;

    window.speechSynthesis.speak(speech);
}
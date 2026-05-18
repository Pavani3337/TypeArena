const textDisplay =
    document.getElementById("textDisplay");

const typingInput =
    document.getElementById("typingInput");

const timeValue =
    document.getElementById("timeValue");

const wpmValue =
    document.getElementById("wpmValue");

const accuracyValue =
    document.getElementById("accuracyValue");

const sampleText =

`Technology is changing the world rapidly.
Consistent practice and learning are the keys
to becoming a skilled software developer.`;

textDisplay.innerText = sampleText;

let timer = 60;

let timeStarted = false;

let interval;

typingInput.addEventListener("input", () => {

    if (!timeStarted) {

        startTimer();

        timeStarted = true;

    }

    calculateResults();

});

function startTimer() {

    interval = setInterval(() => {

        timer--;

        timeValue.innerText = timer;

        if (timer === 0) {

            clearInterval(interval);

            typingInput.disabled = true;

        }

    }, 1000);

}

function calculateResults() {

    const typedText =
        typingInput.value;

    const typedWords =
        typedText.trim().split(" ").length;

    const wpm =
        typedWords;

    wpmValue.innerText = wpm;

    let correctChars = 0;

    for (let i = 0; i < typedText.length; i++) {

        if (typedText[i] === sampleText[i]) {

            correctChars++;

        }

    }

    const accuracy =
        Math.floor(

            (correctChars / typedText.length) * 100

        ) || 0;

    accuracyValue.innerText = accuracy;

}

function restartArena() {

    clearInterval(interval);

    timer = 60;

    timeStarted = false;

    timeValue.innerText = timer;

    wpmValue.innerText = 0;

    accuracyValue.innerText = 100;

    typingInput.value = "";

    typingInput.disabled = false;

}
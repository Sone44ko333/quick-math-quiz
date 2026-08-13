const form = document.querySelector("#quizForm");

const resultBox =
    document.querySelector("#resultBox");

const resultText =
    document.querySelector("#disp");

const againBtn =
    document.querySelector("#againBtn");


form.addEventListener("submit", showResult);


function showResult(event) {

    event.preventDefault();


    let points = 0;


    if (
        document.querySelector("#answerOne").checked
    ) {
        points++;
    }


    if (
        document.querySelector("#answerTwo").checked
    ) {
        points++;
    }


    if (
        document.querySelector("#answerThree").checked
    ) {
        points++;
    }


    if (
        document.querySelector("#answerFour").checked
    ) {
        points++;
    }


    if (
        document.querySelector("#answerFive").checked
    ) {
        points++;
    }


    let message = "";


    if (points === 5) {

        message =
            `Perfect! 🎉 Your score: ${points} / 5`;

    }

    else if (points >= 3) {

        message =
            `Great job! ⭐ Your score: ${points} / 5`;

    }

    else {

        message =
            `Keep practicing! 💪 Your score: ${points} / 5`;

    }


    resultText.textContent = message;

    resultBox.style.display = "block";


    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}




againBtn.addEventListener("click", function () {

    form.reset();

    resultBox.style.display = "none";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




gsap.from(".quiz-header", {
    opacity: 0,
    y: -40,
    duration: 0.8
});


gsap.from(".question", {
    opacity: 0,
    y: 35,
    duration: 0.7,
    stagger: 0.12,
    delay: 0.3
});


gsap.from(".btn", {
    opacity: 0,
    y: 30,
    duration: 0.7,
    delay: 0.9
});
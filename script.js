/* =========================================================
   SUPABASE CONFIGURATION
========================================================= */

const SUPABASE_URL = "https://pvozbxshjiloqzmulymn.supabase.co";

const SUPABASE_KEY = "sb_publishable_Ka5GbLH7N7UHdUw4f_AQrQ_jMeZax0E";


const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );


/* =========================================================
   SESSION
========================================================= */

let sessionId =
    sessionStorage.getItem("love_game_session");

if (!sessionId) {

    sessionId =
        crypto.randomUUID();

    sessionStorage.setItem(
        "love_game_session",
        sessionId
    );
}


/* =========================================================
   DATABASE LOGGER
========================================================= */

async function saveResponse(
    page,
    question,
    answer
) {

    try {

        const { error } =
        await supabaseClient
            .from("love-game")
            .insert({

                session_id: sessionId,

                page: page,

                question: question,

                answer: answer

            });

        if (error) {

            console.error(
                "Supabase error:",
                error
            );

        } else {

            console.log(
                "Saved:",
                answer
            );
        }

    } catch (error) {

        console.error(
            "Connection error:",
            error
        );

    }
}


/* =========================================================
   PAGE SYSTEM
========================================================= */

let currentPage = 1;

function goToPage(page) {

    document
        .querySelectorAll(".page")
        .forEach(p =>
            p.classList.remove("active")
        );

    const next =
        document.getElementById(
            "page" + page
        );

    if (!next) return;

    next.classList.add("active");

    currentPage = page;

    updateProgress();

    document
        .querySelector(".game")
        .scrollTop = 0;

    if (page === 8) {

        startTypewriter();

    }

    saveResponse(
        page,
        "Navigation",
        `Opened page ${page}`
    );
}


/* =========================================================
   PROGRESS
========================================================= */

function updateProgress() {

    const percent =
        ((currentPage - 1) / 8) * 100;

    document
        .getElementById("progress")
        .style.width =
        percent + "%";
}


/* =========================================================
   PAGE 2 — PLEA
========================================================= */

function plead(choice) {

    const buttons =
        document.querySelectorAll(
            "#page2 .option"
        );

    buttons.forEach(button =>
        button.classList.remove(
            "selected"
        )
    );

    buttons[choice]
        .classList.add("selected");

    const answers = [

        "😇 Completely innocent",

        "🤔 I'm not sure",

        "😏 Maybe a little",

        "❤️ I stole yours"

    ];

    const reactions = [

        "🚨 LIE DETECTED! The investigation has serious doubts. 😂",

        "🤔 Interesting answer... we'll need more evidence.",

        "😏 AHA! We knew you were hiding something.",

        "❤️ CONFESSION ACCEPTED. The case just became very interesting."

    ];

    document
        .getElementById("pleadReaction")
        .textContent =
        reactions[choice];

    document
        .getElementById("pleadReaction")
        .classList.remove("hidden");

    document
        .getElementById("pleadNext")
        .classList.remove("hidden");

    saveResponse(
        2,
        "Do you plead GUILTY?",
        answers[choice]
    );
}


/* =========================================================
   PAGE 3 — EVIDENCE
========================================================= */

let evidenceCount = 0;

function showEvidence(number) {

    const evidence =
        document.getElementById(
            "evidence" + number
        );

    if (
        evidence.style.display !== "block"
    ) {

        evidence.style.display = "block";

        evidenceCount++;

        saveResponse(
            3,
            "Evidence investigation",
            `Examined Evidence #${number}`
        );
    }

    if (evidenceCount >= 3) {

        document
            .getElementById("evidenceNext")
            .classList.remove("hidden");
    }
}


/* =========================================================
   PAGE 4 — BOXES
========================================================= */

let boxOpened = false;

function openBox(number) {

    if (boxOpened) return;

    boxOpened = true;

    const boxes =
        document.querySelectorAll(
            ".box"
        );

    boxes[number - 1]
        .style.transform =
        "scale(.92)";

    const messages = [

        "😂 BOX 1: Your reward is a terrible joke. Apparently texting normally wasn't enough. 😭❤️",

        "🥹 BOX 2: SECRET MESSAGE — Sometimes I randomly smile when I remember something you said. ❤️",

        "💖 BOX 3: DANGEROUS CONTENT — You may not realize it, but you've become one of my favorite people."

    ];

    document
        .getElementById("boxReaction")
        .textContent =
        messages[number - 1];

    document
        .getElementById("boxReaction")
        .classList.remove("hidden");

    document
        .getElementById("boxNext")
        .classList.remove("hidden");

    saveResponse(
        4,
        "Which mystery box did you choose?",
        `BOX ${number}`
    );
}


/* =========================================================
   PAGE 5 — MEMORY
========================================================= */

function memoryAnswer(choice) {

    const buttons =
        document.querySelectorAll(
            "#page5 .option"
        );

    buttons.forEach(button =>
        button.classList.remove(
            "selected"
        )
    );

    buttons[choice]
        .classList.add("selected");

    const answers = [

        "😂 Laugh about something stupid",

        "❤️ Have a serious conversation",

        "🥹 Make a random little memory",

        "😭 ALL OF THE ABOVE"

    ];

    const reactions = [

        "😂 Honestly, we'd probably end up laughing at something completely ridiculous.",

        "❤️ The serious conversations matter too.",

        "🥹 Exactly. The little moments are usually the ones we remember.",

        "🏆 MEMORY LEVEL: 100%. Somebody has been paying attention. 😏❤️"

    ];

    document
        .getElementById("memoryReaction")
        .textContent =
        reactions[choice];

    document
        .getElementById("memoryReaction")
        .classList.remove("hidden");

    document
        .getElementById("memoryNext")
        .classList.remove("hidden");

    saveResponse(
        5,
        "What would we actually do together?",
        answers[choice]
    );
}


/* =========================================================
   PAGE 6 — MOVING REWARD
========================================================= */

const rewardButton =
    document.getElementById(
        "rewardButton"
    );

const rewardArea =
    document.querySelector(
        ".reward-area"
    );

let rewardAttempts = 0;

function moveReward() {

    rewardAttempts++;

    const areaWidth =
        rewardArea.clientWidth;

    const areaHeight =
        rewardArea.clientHeight;

    const buttonWidth =
        rewardButton.offsetWidth;

    const buttonHeight =
        rewardButton.offsetHeight;

    const maxX =
        Math.max(
            0,
            areaWidth -
            buttonWidth
        );

    const maxY =
        Math.max(
            0,
            areaHeight -
            buttonHeight
        );

    const x =
        Math.random() *
        maxX;

    const y =
        Math.random() *
        maxY;

    rewardButton.style.left =
        x + "px";

    rewardButton.style.top =
        y + "px";

    rewardButton.style.transform =
        "none";

    if (rewardAttempts === 3) {

        rewardButton.textContent =
            "YOU REALLY WANT IT? 😂";
    }

    if (rewardAttempts >= 5) {

        rewardButton.textContent =
            "OKAY OKAY 😭❤️";
    }

    saveResponse(
        6,
        "Claim the reward",
        `Attempt ${rewardAttempts}`
    );
}


/* Desktop */

rewardButton.addEventListener(
    "mouseenter",
    moveReward
);


/* Mobile */

rewardButton.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        if (rewardAttempts < 5) {

            moveReward();

        }

    }, {
        passive: false
    }
);


/* Eventually allow click */

rewardButton.addEventListener(
    "click",
    function() {

        if (rewardAttempts >= 5) {

            saveResponse(
                6,
                "Claim the reward",
                "Successfully claimed reward"
            );

            document
                .getElementById(
                    "rewardReaction"
                )
                .textContent =
                "😂 Fine! You earned it. But there's still something you haven't discovered...";

            document
                .getElementById(
                    "rewardReaction"
                )
                .classList.remove(
                    "hidden"
                );

            setTimeout(
                () => goToPage(7),
                1200
            );

        } else {

            moveReward();

        }

    }
);


/* =========================================================
   PAGE 8 — TYPEWRITER
========================================================= */

let typewriterStarted = false;

function startTypewriter() {

    if (typewriterStarted)
        return;

    typewriterStarted = true;

    const text =
        `I don't know exactly when it happened...

Maybe it was one conversation.

Maybe one laugh.

Maybe all those little moments I didn't think would matter.

But somewhere along the way...

you became someone I genuinely care about. ❤️

And if making you smile was a game...

I'd happily lose every single round.

Not because I like losing...

but because seeing you smile is a pretty good prize. 🥹❤️`;

    const element =
        document.getElementById(
            "typewriter"
        );

    let index = 0;

    function type() {

        if (index < text.length) {

            element.textContent +=
                text[index];

            index++;

            setTimeout(
                type,
                32
            );

        } else {

            document
                .getElementById(
                    "finalButton"
                )
                .classList.remove(
                    "hidden"
                );

            saveResponse(
                8,
                "Secret message",
                "Completed reading secret message"
            );
        }
    }

    type();
}


/* =========================================================
   FINISH
========================================================= */

function finishGame() {

    saveResponse(
        8,
        "Mission completion",
        "Completed the secret level"
    );

    createConfetti();

    setTimeout(
        () => goToPage(9),
        1200
    );
}


/* =========================================================
   CONFETTI
========================================================= */

function createConfetti() {

    const symbols = [
        "❤️",
        "💕",
        "✨",
        "💖",
        "🥹",
        "🎉"
    ];

    for (
        let i = 0; i < 80; i++
    ) {

        const piece =
            document.createElement(
                "div"
            );

        piece.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        piece.style.position =
            "fixed";

        piece.style.left =
            Math.random() * 100 +
            "vw";

        piece.style.top =
            "-30px";

        piece.style.zIndex =
            "100";

        piece.style.pointerEvents =
            "none";

        piece.style.fontSize =
            10 +
            Math.random() * 18 +
            "px";

        piece.style.animation =
            "confettiFall 3s linear forwards";

        document.body.appendChild(
            piece
        );

        setTimeout(
            () => piece.remove(),
            3500
        );
    }
}


/* =========================================================
   FINAL
========================================================= */

function celebrate() {

    saveResponse(
        9,
        "Final verdict",
        "Accepted the verdict"
    );

    createConfetti();

    setTimeout(
        () => {

            alert(
                "❤️ CASE CLOSED.\n\n" +
                "Verdict accepted.\n\n" +
                "You officially owe the investigator one smile. 😂❤️"
            );

        },
        500
    );
}


/* =========================================================
   INITIALIZE
========================================================= */

updateProgress();
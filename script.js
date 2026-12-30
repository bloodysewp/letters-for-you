const envelopes = document.querySelectorAll(".envelope");

const overlay = document.getElementById("letterOverlay");
const passwordScreen = document.getElementById("passwordScreen");
const letterScreen = document.getElementById("letterScreen");

const passwordTitle = document.getElementById("passwordTitle");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");

const letterTitle = document.getElementById("letterTitle");
const letterMessage = document.getElementById("letterMessage");

const unlockButton = document.getElementById("unlockButton");

const closeLetter = document.getElementById("closeLetter");
const closeLetterInside = document.getElementById("closeLetterInside");

let selectedName = "";

const greetings = {
    Cadmiel: "My love,",
    Rodaina: "Dear Rody,",
    Yasser: "Dear Yasser,",
    Celena: "Dear Celena,",
    Alex: "Dear Alex,",
    Amani: "Dear Amani,",
    Reno: "Dear Reno,",
    Maryam: "Dear Maryam,",
    Mariyam: "Dear Mariyam,"
};

// Temporary testing password.
// Do NOT use real passwords here.
const passwords = {
    Cadmiel: "26082026",
    Rodaina: "bunipupi1311",
    Yasser: "wyybejuly05",
    Celena: "04252010",
    Alex: "june151989",
    Amani: "october31",
    Reno: "october2nd2023",
    Maryam: "september27",
    Mariyam: "august312010"
};

envelopes.forEach((envelope) => {
    envelope.addEventListener("click", () => {
        selectedName = envelope.dataset.name;

        passwordTitle.textContent = `A letter for ${selectedName}`;
        passwordInput.value = "";
        passwordError.textContent = "";

        passwordScreen.style.display = "block";
        letterScreen.style.display = "none";

        overlay.classList.add("visible");
    });
});

unlockButton.addEventListener("click", () => {
    if (passwordInput.value === passwords[selectedName]) {
        passwordScreen.style.display = "none";
        letterScreen.style.display = "block";

        letterTitle.textContent = greetings[selectedName];
        letterMessage.textContent = letters[selectedName];

    } else {
        passwordError.textContent = "That password isn't correct. Try again.";
    }
});

function closePopup() {
    overlay.classList.remove("visible");
}

closeLetter.addEventListener("click", closePopup);
closeLetterInside.addEventListener("click", closePopup);

overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
        closePopup();
    }
});
const letters = {
    Cadmiel: `Happy New Year!

oh em gee!! It's our first New Year together!! I'm so thankful to God for bringing you into my life. You helped me through so much, and you helped me see all the beauty in life and you also bring out the best version of me. Words can never describe how much I love you and how much I appreciate you, because the word love on its own is not enough. You're always so sweet to me and you're really loving, too. I feel so seen, so safe and so loved whenever I'm with you. You make life worth living and give me reason to keep going. You understand me better than anyone else does and ever has and you never make me feel like I'm too much, either. I love being around you, your presence alone is enough to make me feel better. God knew I needed someone as wonderful as you, so He put you into my life and I'm forever grateful that He did so. I feel so complete when I'm with you, my heart warms up and my mind feels at ease. You make everything so much easier even if you don't know it. Loving you is my favourite part about my life, and I will never stop.
Happy new year once again, pretty boy. I love you so much.`,

    Rodaina: `Happy New Year ya Rody!!!

I'm so happy we're spending another year together <3 You mean a lot to me, and I always appreciate your efforts to show your care and affection for me. You're also really fun, and I love hanging out with you always. Our friendship has healed me in so many ways. You stayed with me at my lowest and helped me get out of the horrible place I was in when I thought I was beyond helping. The way you care for others is so sweet, and you're also very smart and lovable as well. One of the most creative people I've ever known! It's a talent, really. You deserve so much love and all the best, and I pray you will always get that.
Happy new year Rody!!! I love you so much.`,

    Yasser: `Happy New Year Yasser!!!

oh my gosh can you imagine?! This'll be our 2nd year of being friends! I still remember the beef we had with each other before for absolutely NO REASON 😭
You know, our calls and playing together really helped me get through the year, when I thought I had no one, you and Rody would always show up for me. Yes, we may be distant sometimes, but our bond never gets affected by that and that's something I really appreciate. You're also funny and super creative as well! I mean, your art is peak creativity, not gonna lie, it's AWESOME! You're also intelligent and educated about a lot of things, it's nice to see a smart person. 🙂‍↕️ 
I pray life always goes your way, you deserve so many good things in life.

“Most people I thought were my friends… they couldn't even stand to be in the same room as me. You don't seem to hate my living guts.”

Happy new year, Yasser)`,

    Celena: `Happy new year!

I'm so grateful for all the little moments we've shared and everything that makes our friendship what it is. I hope you never lose the things that make you who you are. I hope you find happiness in unexpected places, meet wonderful people, and get the chance to experience everything you've been looking forward to. No matter where life takes us, I hope we continue making memories and sharing plenty of laughs along the way. You deserve so many good things, and I genuinely hope life brings them your way. Thank you for being part of my life, Celena. I'm really glad to know you.

Happy new year!! I love you!!`,

    Alex: `Happy new year, Arzhel!!

Honestly, I don't even know where to begin with you. Our friendship is probably one of the more questionable things I've experienced, but somehow that's what makes it fun. Thank you for all the random conversations, questionable jokes, stupid moments, and the general chaos. I genuinely appreciate having someone I can joke around with without having to take everything seriously. I hope life treats you well, that you achieve whatever ridiculous or ambitious things you have planned, and that you never run out of things to laugh about.

Happy new year!!`,

    Amani: `Happy new year!!

I really appreciate having you in my life. Sometimes I don't think we realise how much the people around us mean to us, and I don't want you to ever feel like you're just another person in my life. I'm genuinely super for you, you don't know how much you really saved and helped me. hope life brings you so many beautiful things, because you deserve happiness, peace, and people who appreciate you just as much as you deserve.

Happy new year!! I love you so much`,

    Reno: `Happy new year!!

I don't think I say this enough, but I'm really glad to have you in my life.

I appreciate all our conversations, the laughs in class and almost getting murdered by Esther 😭 Even the ordinary days become a little more memorable when you have good people around you, and I'm grateful you're one of them. I hope the year gives you plenty of reasons to smile and I hope you achieve the things you've been working towards and never doubt that you're capable of so much more than you realise. Thank you for being part of my life. I hope our friendship continues to bring us plenty of great memories!

Happy new year!!`,

    Maryam: `Happy new year!!

I hope life brings you plenty of happiness, good opportunities, and memorable experiences. I hope you achieve the things you set your mind to and that the coming year treats you kindly. Even though we didn't really talk all the time, I think it's always nice to have good people around, and I'm glad to know you.
Thank you for accepting the way I cope, actually. 😭 It's really rare I find someone who does it and I appreciate it a lot. I feel like with you, I can never be judged. Thank you.

Happy New Year!! I love you!`,

    Mariyam: `Happy new year!!

Я просто хотела написать тебе несколько тёплых слов и сказать, что я рада знакомству с тобой. Искренне желаю тебе только самого хорошего. Пусть в твоей жизни всегда будет место для счастья, приятных мелочей и новых возможностей. Желаю тебе успехов во всём, за что ты берёшься, и побольше моментов, которые заставляют тебя улыбаться. Пусть впереди тебя ждёт много прекрасных сюрпризов, хороших воспоминаний и добрых людей. Даже в трудные дни надеюсь, что у тебя всегда найдётся что-то, чего можно с нетерпением ждать.

Happy new year!! I love you!!`
};
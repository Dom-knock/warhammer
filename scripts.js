AOS.init({
    once: false,
    mirror: true
});

gsap.registerPlugin(ScrambleTextPlugin);

const spacer = document.querySelector(".spacer");

gsap.set(".spacer", { perspective: 650 });

const outerRX = gsap.quickTo(".title-outer", "rotationX", {
    duration: 0.4,
    ease: "power3.out"
});

const outerRY = gsap.quickTo(".title-outer", "rotationY", {
    duration: 0.4,
    ease: "power3.out"
});

const innerX = gsap.quickTo(".main-title", "x", {
    duration: 0.4,
    ease: "power3.out"
});

const innerY = gsap.quickTo(".main-title", "y", {
    duration: 0.4,
    ease: "power3.out"
});

spacer.addEventListener("pointermove", (e) => {
    outerRX(gsap.utils.interpolate(12, -12, e.y / window.innerHeight));
    outerRY(gsap.utils.interpolate(-12, 12, e.x / window.innerWidth));
    innerX(gsap.utils.interpolate(-20, 20, e.x / window.innerWidth));
    innerY(gsap.utils.interpolate(-12, 12, e.y / window.innerHeight));
});

spacer.addEventListener("pointerleave", () => {
    outerRX(0);
    outerRY(0);
    innerX(0);
    innerY(0);
});

const phrases = [
    "Une galaxie en guerre ! La galaxie est le théâtre d'une guerre sans fin, et la survie de chaque âme ne tient qu'à un fil.",
    "Il n'y a pas de temps pour la paix. Pas de répit. Pas de pardon. Il n'y aura que la guerre."
];

let index = 0;

const button = document.querySelector("#next");
const text = document.querySelector(".baratin");

button.addEventListener("click", () => {
    index = (index + 1) % phrases.length;

    gsap.to(text, {
        duration: 3.5,
        ease: "power2.inOut",
        scrambleText: {
            text: phrases[index],
            chars: "upperAndLowerCase",
            revealDelay: 0.2,
            tweenLength: true
        }
    });
});

const boutonTexte = document.querySelector("#btn-texte");
const zoneTexte = document.querySelector("#texte-cache");
const texteIntro = document.querySelector("#texte-intro");

const texteWarhammer = `Depuis plus de cent siècles, l'Empereur se tient immobile sur le Trône d'Or de Terra. Il est le Maître de l'Humanité par la volonté des dieux et le seigneur d'un million de planètes, par la force de ses innombrables armées. Cette carcasse pourrissante est parcourue par des énergies invisibles datant de l'Âge Sombre de la Technologie. L'Empereur est le Seigneur Charognard de l'Imperium, pour lequel mille âmes meurent chaque jour, au nom duquel le sang est bu et la chair dévorée. Car l'Imperium est fait de sang et de chair humaine. Être un homme en cette époque, c'est n'être qu'un individu parmi la multitude. C'est vivre sous le régime le plus cruel et le plus sanglant que l'on puisse imaginer.
Vous pouvez vous y aventurer si vous l'osez, car en cette ère noire et impitoyable, vous ne trouverez nul espoir. Préparez votre esprit aux épreuves qui l'attendent. Oubliez le pouvoir de la technologie, de la science et de l'Humanité. Renoncez aux promesses du progrès et de la connaissance, car il n'y a pas de paix dans les étoiles, seulement une éternité de carnages et le rire de dieux avides.
L'univers est vaste, et quoi qu'il arrive, nul ne se souviendra de vous…`;

let texteVisible = false;

function afficherTexteLettreParLettre() {
    texteIntro.innerHTML = "";

    const paragraphes = texteWarhammer.split("\n");

    paragraphes.forEach((paragraphe, indexParagraphe) => {
        const p = document.createElement("p");
        p.classList.add("paragraphe-texte");

        const mots = paragraphe.split(" ");

        mots.forEach((mot, indexMot) => {
            const wordSpan = document.createElement("span");
            wordSpan.classList.add("word");

            for (let i = 0; i < mot.length; i++) {
                const charSpan = document.createElement("span");
                charSpan.classList.add("char");
                charSpan.textContent = mot[i];
                wordSpan.appendChild(charSpan);
            }

            p.appendChild(wordSpan);

            if (indexMot < mots.length - 1) {
                p.appendChild(document.createTextNode(" "));
            }
        });

        texteIntro.appendChild(p);
    });

    gsap.from("#texte-intro .char", {
        opacity: 0,
        y: 20,
        duration: 0.05,
        stagger: 0.008,
        ease: "power2.out"
    });
}
const resumeCard = document.querySelector(".resume-card");

boutonTexte.addEventListener("click", () => {
    if (!texteVisible) {
        zoneTexte.classList.add("show");
        resumeCard.style.display = "none";
        afficherTexteLettreParLettre();
        boutonTexte.textContent = "Masquer le texte";
        texteVisible = true;
    } else {
        zoneTexte.classList.remove("show");
        texteIntro.innerHTML = "";
        resumeCard.style.display = "block";
        boutonTexte.textContent = "Voir le texte";
        texteVisible = false;
    }
});

gsap.registerPlugin(Flip);

const cardsFactions = document.querySelectorAll(".card-factions");

cardsFactions.forEach((card) => {
    const products = card.querySelectorAll(".product");
    const factionTitle = card.querySelector(".faction-title");
    const factionText = card.querySelector(".faction-text");

    let active = card.querySelector('.product[data-grid="img-1"]');

    products.forEach((product) => {
        product.addEventListener("click", () => {
            if (product === active) return;

            const state = Flip.getState(products);

            const ancienneZone = active.dataset.grid;
            active.dataset.grid = product.dataset.grid;
            product.dataset.grid = ancienneZone;

            active = product;

            factionTitle.textContent = product.dataset.title;
            factionText.textContent = product.dataset.text;

            Flip.from(state, {
                duration: 0.5,
                absolute: true,
                ease: "power1.inOut"
            });
        });
    });
});
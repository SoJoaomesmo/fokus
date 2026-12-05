const html = document.querySelector('html');
const focoBtn = document.querySelector('.app__card-button--foco');
const curtoBtn = document.querySelector('.app__card-button--curto');
const longoBtn = document.querySelector('.app__card-button--longo');
const btns = document.querySelectorAll('.app__card-button');

const img = document.querySelector('.app__image');
const title = document.querySelector(".app__title");
const musicInput = document.querySelector("#alternar-musica");

const music = new Audio("./sons/luna-rise-part-one.mp3");
const somIniciar = new Audio('./sons/play.wav');
const somPausar = new Audio('./sons/pause.mp3');
const somFinalizar = new Audio('./sons/beep.mp3');

let currentTheme = "foco";
const duracaoFoco = 1500;
const duracaoCurto = 300;
const duracaoLongo = 900;

music.loop = true;

musicInput.addEventListener("change", () => {
    if (musicInput.checked) music.play();
    else music.pause();
});



const changeTheme = (theme, btn) => {
    html.setAttribute("data-contexto", theme);
    img.setAttribute("src", `/imagens/${theme}.png`);
    currentTheme = theme;

    switch (theme) {
        case "descanso-curto":
            title.innerHTML = `Que tal dar uma respirada?
                <strong class="app__title-strong">
                Faça uma pausa curta!</strong>`;
            break;

        case "descanso-longo":
            title.innerHTML = `Hora de voltar à superfície.
                <strong class="app__title-strong">
                Faça uma pausa longa.</strong>`;
            break;

        default:
            title.innerHTML = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">
                mergulhe no que importa.</strong`;
    }

    btns.forEach((element) => {
        element.classList.remove("active");
    });

    btn.classList.add("active");
}

focoBtn.addEventListener("click", () => changeTheme("foco", focoBtn))
curtoBtn.addEventListener("click", () => changeTheme("descanso-curto", curtoBtn));
longoBtn.addEventListener("click", () => changeTheme("descanso-longo", longoBtn));

// ----------------------------
// Configuração do temporizador
// ----------------------------
const startPauseBt = document.querySelector('#start-pause');
let tempoDecorridoEmSegundos;
let intervaloId = null;

function zerar() {
    clearInterval(intervaloId);
    intervaloId = null;
}

const contagemRegressiva = () => {
    if (tempoDecorridoEmSegundos <= 0) {
        zerar();
        return;
    }
    tempoDecorridoEmSegundos -= 1;

    const tempoMM = Math.floor(tempoDecorridoEmSegundos / 60).toString();
    const tempoSS = (tempoDecorridoEmSegundos - tempoMM * 60).toString();

    startPauseBt.textContent = tempoMM.padStart(2, "0") + ":" + tempoSS.padStart(2, "0");
    if (tempoDecorridoEmSegundos === 0) {
        zerar();
        void somFinalizar.play().catch(console.error);
        alert('Tempo finalizado!');
    }
};

function iniciarOuPausar() {
    if (intervaloId !== null) {
        zerar();
        void somPausar.play().catch(console.error);
        return;
    }

    switch (currentTheme) {
        case "descanso-curto":
            tempoDecorridoEmSegundos = duracaoCurto;
            break;

        case "descanso-longo":
            tempoDecorridoEmSegundos = duracaoLongo;
            break;

        default:
            tempoDecorridoEmSegundos = duracaoFoco;
    }
    
    if (tempoDecorridoEmSegundos <= 0) {
        return;
    }
    intervaloId = setInterval(contagemRegressiva, 1000);
    void somIniciar.play().catch(console.error);
}

startPauseBt.addEventListener('click', iniciarOuPausar);
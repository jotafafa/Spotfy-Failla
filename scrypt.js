/* SPOTIFY - Lógica do Player */

// Elementos do Player 
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const playerImg = document.getElementById('player-img');

// Lógica para clicar no Card e atualizar o player
document.querySelectorAll('.spotify-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('.card-title').innerText;
        const artist = card.querySelector('.card-desc').innerText;
        const img = card.querySelector('img').src;

        // Atualiza apenas se os elementos existirem
        if (playerTitle) playerTitle.innerText = title;
        if (playerArtist) playerArtist.innerText = artist;
        if (playerImg) playerImg.src = img;
    });
});

// Lógica do botão Play/Pause Principal
const playBtn = document.querySelector('.main-play');

if (playBtn) {
    playBtn.addEventListener('click', () => {
        playBtn.classList.toggle('fa-circle-play');
        playBtn.classList.toggle('fa-circle-pause');
    });
}
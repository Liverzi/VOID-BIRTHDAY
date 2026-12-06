const songs = [
    {
        id: 1,
        file: 'songs/birthday-song.mp3',
        title: 'The Birthday Song',
        artist: 'Eric Lloyd, Michael Anthony Williams',
        cover: 'img/covers/birthday-song.jpg'
    },
    {

        id: 2,
        file: 'songs/1-battery-girl.mp3',
        title: '1% Battery Girl',
        artist: 'Zenless Zone Zero',
        cover: 'img/covers/1-battery-girl.jpg' // Путь к обложке (если она есть)
    },
    {
        id: 3,
        file: 'songs/better-undressed.mp3',
        title: 'Better Undressed',
        artist: 'girli',
        cover: 'img/covers/better-undressed.jpg'
    },

    {
        id: 4,
        file: 'songs/cicada.mp3',
        title: 'Cicada',
        artist: 'Good Kid',
        cover: 'img/covers/cicada.jpg'
    },
    {
        id: 5,
        file: 'songs/dealer.mp3',
        title: "Why's this dealer",
        artist: 'Niko B',
        cover: 'img/covers/dealer.jpg'
    },
    {
        id: 6,
        file: 'songs/favor.mp3',
        title: 'Favor (From The Hunger Games)',
        artist: 'Gigi Perez',
        cover: 'img/covers/favor.jpg'
    },
    {
        id: 7,
        file: 'songs/Frictionless-Wipe.mp3',
        title: 'Frictionless Wipe',
        artist: 'OCT, Peter Pappalardo',
        cover: 'img/covers/frictionless-wipe.jpg'
    },
    {
        id: 8,
        file: 'songs/i-just-might.mp3',
        title: 'I Just Might',
        artist: 'Bruno Mars',
        cover: 'img/covers/i-just-might.jpg'
    },
    {
        id: 9,
        file: 'songs/mr-electric-blue.mp3',
        title: 'Mr Electric Blue',
        artist: 'Benson Boone',
        cover: 'img/covers/mr-electric-blue.jpg'
    },
    {
        id: 10,
        file: 'songs/seventeen-going-under.mp3',
        title: 'Seventeen Going Under',
        artist: 'Sam Fender',
        cover: 'img/covers/seventeen-going-under.jpg'
    },
    {
        id: 11,
        file: 'songs/su.mp3',
        title: "I'd Rather Be Me With You",
        artist: 'Steven Universe',
        cover: 'img/covers/su.jpg'
    },
    {
        id: 12,
        file: 'songs/wait-for-it.mp3',
        title: '"Wait for It"',
        artist: 'Hamilton',
        cover: 'img/covers/wait-for-it.jpg'
    },
    {
        id: 13,
        file: 'songs/run-for-cover.mp3',
        title: 'Run For Cover',
        artist: 'The Killers',
        cover: 'img/covers/run-for-cover.jpg'
    }
];



const audio = new Audio();
let currentSongIndex = 0;
let isPlaying = false; // Флаг: играет музыка или нет
let currentSongName = document.querySelectorAll('.current-song-name');
let curentSingerName = document.querySelectorAll('.current-singer-name');

// DOM-элементы управления
const btnPlay = document.getElementById('btn-play');
const btnNext = document.getElementById('btn-next');
const btnPrev = document.getElementById('btn-prev');
const volumeSlider = document.getElementById('volume-slider');
const playlistContainer = document.getElementById('playlist-container');

function renderPlaylist() {
    playlistContainer.innerHTML = '';
    songs.forEach((song, index) => {
        const article = document.createElement('article');
        article.dataset.index = index;
        article.innerHTML = `
            <img src="style/img/achievements/little-star.png">
            <div class="song-info">
                <h3>${song.title}</h3>
                <h3>${song.artist}</h3>
            </div>
        `;
        article.addEventListener('click', () => {
            currentSongIndex = index;
            loadAndPlaySong();
        });
        playlistContainer.appendChild(article);
    });
}
renderPlaylist();

function display(songId) {
    let song = songs[songId];
    currentSongName.forEach(insertPlace => {
        insertPlace.innerHTML = song.title;
    });
    curentSingerName.forEach(insertPlace => {
        insertPlace.innerHTML = song.artist;
    });
    
    const allArticles = playlistContainer.querySelectorAll('article');
    allArticles.forEach(art => art.classList.remove('active'));
    if(allArticles[songId]) allArticles[songId].classList.add('active');
}

function loadAndPlaySong() {
    const song = songs[currentSongIndex];
    audio.src = song.file;
    audio.volume = 0.1;
    
    audio.play().then(() => {
        isPlaying = true;
        updatePlayBtnState();
        display(currentSongIndex);
    }).catch(error => {
        console.error("Ошибка воспроизведения:", error);
    });
}

function togglePlay() {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        // Если audio.src пустой, значит трек еще не выбран
        if (!audio.src) {
            loadAndPlaySong();
            return;
        }
        audio.play();
        isPlaying = true;
    }
    updatePlayBtnState();
}

function updatePlayBtnState() {
    if (isPlaying) {
        btnPlay.classList.remove('is-paused'); 
    } else {
        btnPlay.classList.add('is-paused');
    }
    
    // Обновляем иконку на плашке в углу
    updateAsidePlayIcon(); 
}


btnPlay.addEventListener('click', togglePlay);

btnNext.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadAndPlaySong();
});

btnPrev.addEventListener('click', () => {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
    } else {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        loadAndPlaySong();
    }
});

volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

audio.addEventListener('ended', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadAndPlaySong();
});

document.addEventListener('click', function initAudio() {
    if (!audio.src) {
        loadAndPlaySong();
    }
    document.removeEventListener('click', initAudio);
}, { once: true });

// Находим элементы в плашке
const asidePlayBtn = document.getElementById('aside-play-btn');

// Синхронизируем иконку Play/Pause на плашке
function updateAsidePlayIcon() {
    if (!asidePlayBtn) return; // Защита, если кнопки нет на странице
    
    if (isPlaying) {
        asidePlayBtn.src = 'style/img/sprites/pause.png'; 
    } else {
        asidePlayBtn.src = 'style/img/sprites/play.png';
    }
}

asidePlayBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Чтобы клик не срабатывал на всю плашку
    togglePlay();
});


let aside = document.querySelector('aside');
let closebtn = document.querySelector('.close-btn');

aside.addEventListener('click', () => {
    let player = document.querySelector('.music-player');
    if (player.style.visibility == 'visible') {
        player.style.visibility = 'hidden';
    } else {
        aside.style.visibility = 'hidden';
        player.style.visibility = 'visible';
    }
})

closebtn.addEventListener('click', () => {
    let player = document.querySelector('.music-player');
    if (player.style.visibility == 'visible') {
        player.style.visibility = 'hidden';
        aside.style.visibility = 'visible';
    } else {
        aside.style.visibility = 'hidden';
        player.style.visibility = 'visible';
    }
})
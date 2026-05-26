const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const playIcon = document.getElementById('play-icon');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume-slider');
const volumeIcon = document.getElementById('volume-icon');
const playerContainer = document.querySelector('.player-container');

// التأكد من حالة التشغيل
let isPlaying = false;

// تشغيل الأغنية
function playSong() {
    isPlaying = true;
    playerContainer.classList.add('playing');
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
    audio.play();
}

// إيقاف الأغنية مؤقتاً
function pauseSong() {
    isPlaying = false;
    playerContainer.classList.remove('playing');
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
    audio.pause();
}

// زر التشغيل والإيقاف
playBtn.addEventListener('click', () => (isPlaying ? pauseSong() : playSong()));

// تحديث شريط التقدم والوقت
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    
    // إذا لم يتم تحميل المدة بعد (تجنب الـ NaN)
    if (!duration) return;

    // حساب النسبة المئوية للشريط
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // حساب وعرض الوقت الحالي
    let currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) currentSeconds = `0${currentSeconds}`;
    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;

    // حساب وعرض الوقت الإجمالي للأغنية
    let durationMinutes = Math.floor(duration / 60);
    let durationSeconds = Math.floor(duration % 60);
    if (durationSeconds < 10) durationSeconds = `0${durationSeconds}`;
    durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
}

// تغيير مكان تشغيل الأغنية عند الضغط على الشريط (Seek)
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    if (duration) {
        audio.currentTime = (clickX / width) * duration;
    }
}

// التحكم في مستوى الصوت وتحديث الأيقونة
function changeVolume(e) {
    const volumeValue = e.target.value;
    audio.volume = volumeValue;

    // تغيير شكل أيقونة الصوت حسب المستوى
    if (volumeValue == 0) {
        volumeIcon.className = 'fas fa-volume-mute';
    } else if (volumeValue < 0.4) {
        volumeIcon.className = 'fas fa-volume-down';
    } else {
        volumeIcon.className = 'fas fa-volume-up';
    }
}

// لفتة جمالية: لما تخلص الأغنية، تعيد من الأول تلقائي
audio.addEventListener('ended', () => {
    pauseSong();
    audio.currentTime = 0;
    progressBar.style.width = '0%';
});

// أزرار التالي والسابق (تأثير ضغطات وموك أب لتطويرك المستقبلي)
nextBtn.addEventListener('click', () => {
    alert("هنا تقدر تضيف مصفوفة (Array) أغانى وتقلب بينهم!");
});
prevBtn.addEventListener('click', () => {
    audio.currentTime = 0;
});

// مستمعي الأحداث (Event Listeners)
audio.addEventListener('timeupdate', updateProgress);
progressContainer.addEventListener('click', setProgress);
volumeSlider.addEventListener('input', changeVolume);

// تعيين الصوت الافتراضي عند التحميل
audio.volume = volumeSlider.value;
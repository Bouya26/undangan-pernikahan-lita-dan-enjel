document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('weddingVideo');
    const bigPlayBtn = document.getElementById('bigPlay');
    const btnPlayPause = document.getElementById('btnPlayPause');
    const btnVolume = document.getElementById('btnVolume');
    const iconVolume = document.getElementById('iconVolume');
    const btnDownload = document.getElementById('btnDownload');
    const btnFullscreen = document.getElementById('btnFullscreen');
    const btnShare = document.getElementById('btnShare');
    const iconPlayPause = document.getElementById('iconPlayPause');
    const toast = document.getElementById('toast');
    const container = document.getElementById('videoContainer');
    
    // Elemen Progress Bar & Waktu
    const seekBar = document.getElementById('seekBar');
    const currentTimeText = document.getElementById('currentTime');
    const durationTimeText = document.getElementById('durationTime');

    // Fungsi Format Waktu
    function formatTime(seconds) {
        if (isNaN(seconds)) return "0:00";
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }

    // Durasi & Progress Bar
    video.addEventListener('loadedmetadata', () => {
        durationTimeText.textContent = formatTime(video.duration);
        seekBar.max = Math.floor(video.duration);
    });

    video.addEventListener('timeupdate', () => {
        seekBar.value = video.currentTime;
        currentTimeText.textContent = formatTime(video.currentTime);
    });

    seekBar.addEventListener('input', () => {
        video.currentTime = seekBar.value;
    });

    // Logika Volume
    video.muted = true;
    video.play().catch(() => { bigPlayBtn.classList.remove('hidden'); });

    function updateVolumeIcon() {
        if (video.muted) {
            iconVolume.innerHTML = `<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;
        } else {
            iconVolume.innerHTML = `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`;
        }
    }

    btnVolume.addEventListener('click', () => {
        video.muted = !video.muted;
        updateVolumeIcon();
        if (!video.muted) showToast('🔊 Suara dinyalakan');
        else showToast('🔇 Suara dimatikan');
    });

    // Play/Pause
    video.addEventListener('play', () => {
        bigPlayBtn.classList.add('hidden');
        iconPlayPause.innerHTML = `<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>`;
    });

    video.addEventListener('pause', () => {
        iconPlayPause.innerHTML = `<path d="M8 5v14l11-7z"/>`;
    });

    video.addEventListener('click', () => { container.classList.toggle('show-controls'); });

    bigPlayBtn.addEventListener('click', () => { 
        video.muted = false; 
        updateVolumeIcon();
        video.play(); 
    });

    btnPlayPause.addEventListener('click', () => {
        if (video.paused) {
            video.muted = false; 
            updateVolumeIcon();
            video.play(); 
        } else {
            video.pause();
        }
    });

    // Fullscreen
    btnFullscreen.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            if (container.requestFullscreen) container.requestFullscreen();
            else if (container.webkitRequestFullscreen) container.webkitRequestFullscreen();
        } else {
            if (document.exitFullscreen) document.exitFullscreen();
        }
    });

    // Download
    btnDownload.addEventListener('click', async () => {
        try {
            showToast('⬇️ Mengunduh video...');
            const response = await fetch(video.src);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url; a.download = 'Undangan-Pernikahan-Enjelita.mp4';
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            showToast('✅ Video berhasil diunduh!');
        } catch (err) { showToast('❌ Gagal mengunduh'); }
    });

    // Share
    btnShare.addEventListener('click', async () => {
        const shareData = { title: 'Undangan Pernikahan', text: 'Anda diundang ke pernikahan kami! 💍', url: window.location.href };
        if (navigator.share) {
            try { await navigator.share(shareData); showToast('✅ Berhasil dibagikan!'); } catch (err) {}
        } else {
            try { await navigator.clipboard.writeText(window.location.href); showToast('🔗 Link disalin!'); } 
            catch (err) { showToast('❌ Gagal menyalin link'); }
        }
    });

    // Toast
    let toastTimer;
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 2500);
    }

    updateVolumeIcon();
});
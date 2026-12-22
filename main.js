// START EXPERIENCE - Butterfly flies, Music plays, Animation starts
const audio = document.getElementById('audioPlayer');
const startOverlay = document.getElementById('startOverlay');
const startButton = document.getElementById('startButton');

// Handle start button click
if (startButton && startOverlay) {
  startButton.addEventListener('click', () => {
    console.log('🦋 Starting experience...');
    
    // Add fly away animation to overlay
    startOverlay.classList.add('fly-away');
    
    // Start audio immediately
    audio.muted = false;
    audio.volume = 0.75;
    audio.play().then(() => {
      console.log('✓ Music started!');
    }).catch(err => {
      console.error('Play failed:', err);
    });
    
    // Wait for butterfly to fly away, then hide overlay and start flowers
    setTimeout(() => {
      startOverlay.style.opacity = '0';
    }, 500);
    
    setTimeout(() => {
      startOverlay.style.display = 'none';
      // Start flower animation
      document.body.classList.remove("not-loaded");
      // Update music player UI
      updateUIPlaying();
      console.log('✓ Experience started!');
    }, 1500);
  });
}

function updateUIPlaying() {
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  if (playIcon && pauseIcon) {
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
  }
}

function updateUIPaused() {
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  if (playIcon && pauseIcon) {
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
  }
}

// Initialize music player controls when page loads
window.addEventListener('DOMContentLoaded', () => {
  initMusicPlayer();
});

// Music Player Controls
function initMusicPlayer() {
  const playBtn = document.getElementById('playBtn');

  if (!audio || !playBtn) return;

  // Handle play/pause button clicks
  playBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    
    try {
      if (audio.paused) {
        audio.muted = false;
        audio.volume = 0.75;
        await audio.play();
        updateUIPlaying();
        playBtn.classList.add('playing');
        setTimeout(() => playBtn.classList.remove('playing'), 500);
      } else {
        audio.pause();
        updateUIPaused();
      }
    } catch (error) {
      console.error('Playback error:', error);
    }
  });

  // Sync UI with audio state
  audio.addEventListener('play', updateUIPlaying);
  audio.addEventListener('pause', updateUIPaused);
}

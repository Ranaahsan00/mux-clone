const circle = document.querySelector('.circle');
const cursor = document.querySelector('.circle-cursor');
const texts = document.querySelectorAll('.first-sec-bottom-text p');
const gifs = document.querySelectorAll('.first-sec-gifs img');

let angleIndex = 0;
const angles = [0, 90, 180, 270]; // Top, Right, Bottom, Left

function rotateCursor(index) {
    const angle = angles[index];
    let transformValue;

    switch (angle) {
        case 0: transformValue = 'translate(-50%, -60px) rotate(0deg)'; break;
        case 90: transformValue = 'translate(60px, -50%) rotate(90deg)'; break;
        case 180: transformValue = 'translate(-50%, 60px) rotate(180deg)'; break;
        case 270: transformValue = 'translate(-60px, -50%) rotate(270deg)'; break;
    }

    cursor.style.transform = transformValue;

    // Highlight text
    texts.forEach((text, i) => {
        if (i === index - 1) {
            text.classList.add('active');
        } else {
            text.classList.remove('active');
        }
    });

    // Control GIFs
    gifs.forEach((gif, i) => {
        gif.style.display = (i === index - 1) ? 'block' : 'none';
    });


    // Call video controller
    handleVideoPlayback(index - 1);
}

// Auto-rotate every 5 seconds
setInterval(() => {
    angleIndex = (angleIndex + 1) % 4;
    rotateCursor(angleIndex);
}, 5000);

// Manual click override
circle.addEventListener('click', (e) => {
    const rect = circle.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = e.clientX - centerX;
    const y = e.clientY - centerY;
    const angle = Math.atan2(y, x) * (180 / Math.PI);

    if (angle >= -45 && angle < 45) angleIndex = 1;        // Right
    else if (angle >= 45 && angle < 135) angleIndex = 2;   // Bottom
    else if (angle >= 135 || angle < -135) angleIndex = 3; // Left
    else angleIndex = 0;                                   // Top

    rotateCursor(angleIndex);
});



// // // VIDEOS // // //
const videoElements = document.querySelectorAll('.video-set video');

function handleVideoPlayback(activeIndex) {
    videoElements.forEach((video, i) => {
        if (i === activeIndex) {
            video.classList.add('active');
            video.play().catch(err => console.warn('Autoplay failed:', err));
        } else {
            video.classList.remove('active');
            video.pause();
            video.currentTime = 0;
        }
    });
}

const paragraphs = document.querySelectorAll('.first-sec-paras p');
let currentIndex = 0;

function cycleParagraphs() {
    // Get current and next paragraph indices
    const nextIndex = (currentIndex + 1) % paragraphs.length;

    // Get DOM elements
    const currentPara = paragraphs[currentIndex];
    const nextPara = paragraphs[nextIndex];

    // Animation
    currentPara.style.transition = 'all 0.5s ease';
    currentPara.style.transform = 'translateY(-20px)';
    currentPara.style.opacity = '0';

    setTimeout(() => {
        // Hide current paragraph after animation
        currentPara.classList.add('d-none');
        currentPara.style.transform = '';
        currentPara.style.opacity = '';
        currentPara.style.transition = '';

        // Show and animate in next paragraph
        nextPara.classList.remove('d-none');
        nextPara.style.transition = 'all 0.5s ease';
        nextPara.style.opacity = '0';
        nextPara.style.transform = 'translateY(20px)';

        // Force reflow to enable transition
        void nextPara.offsetWidth;

        nextPara.style.opacity = '1';
        nextPara.style.transform = 'translateY(0)';

        // Update current index
        currentIndex = nextIndex;

        // Remove inline styles after animation
        setTimeout(() => {
            nextPara.style.transition = '';
            nextPara.style.opacity = '';
            nextPara.style.transform = '';
        }, 500);

    }, 500);
}

// Start cycling every 5 seconds
const interval = setInterval(cycleParagraphs, 5000);

// Optional: Pause on hover
document.querySelector('.first-sec-paras').addEventListener('mouseenter', () => {
    clearInterval(interval);
});

document.querySelector('.first-sec-paras').addEventListener('mouseleave', () => {
    interval = setInterval(cycleParagraphs, 5000);
});

const uploadBox = document.getElementById("uploadBox");
const videoInput = document.getElementById("videoInput");

// Handle file selection
videoInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        alert("Selected video: " + file.name);
    }
});

// Drag & Drop Events
uploadBox.addEventListener("dragover", function (e) {
    e.preventDefault();
    uploadBox.style.backgroundColor = "#fff3cd";
});

uploadBox.addEventListener("dragleave", function (e) {
    e.preventDefault();
    uploadBox.style.backgroundColor = "#fff8e1";
});

uploadBox.addEventListener("drop", function (e) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
        alert("Dropped video: " + file.name);
    }
});

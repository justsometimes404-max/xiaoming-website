// Banner轮播图功能
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.banner-slide');
const dots = document.querySelectorAll('.dot');
let slideInterval;

// 自动播放
function startAutoPlay() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

// 停止自动播放
function stopAutoPlay() {
    clearInterval(slideInterval);
}

// 切换幻灯片
function changeSlide(direction) {
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');

    currentSlideIndex += direction;

    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }

    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

// 指定幻灯片
function currentSlide(index) {
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');

    currentSlideIndex = index - 1;

    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

// 鼠标悬停时停止自动播放
document.querySelector('.banner').addEventListener('mouseenter', stopAutoPlay);
document.querySelector('.banner').addEventListener('mouseleave', startAutoPlay);

// 页面加载完成后初始化轮播图
document.addEventListener('DOMContentLoaded', function() {
    startAutoPlay();
});
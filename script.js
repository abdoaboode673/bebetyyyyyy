// دالة الانتقال بين الصفحات
function goToPage(pageNumber) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber).classList.add("active");

    // تشغيل الموسيقى عند الانتقال للصفحة 3
    if (pageNumber === 3) {
        var audio = document.getElementById("music");
        audio.play();
    }
}

// دالة لعرض الرسالة بعد الضغط على YES في الصفحة 4
function showLoveMessage() {
    document.getElementById("page4").classList.add("hidden");
    document.getElementById("loveMessage").classList.remove("hidden");
}

// زر NO يهرب
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", function() {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// تشغيل الموسيقى في الصفحة الثالثة
document.getElementById("page3").addEventListener("transitionend", function() {
    const music = document.getElementById("music");
    music.play();
});

// إظهار الأحداث في الخط الزمني عند التمرير
const timelineEvents = document.querySelectorAll('.timeline-event');
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    timelineEvents.forEach(event => {
        if (event.offsetTop < scrollPosition + window.innerHeight) {
            event.classList.add('visible');
        }
    });
});

// عرض رسالة أحبك للأبد عند الضغط على YES في الصفحة الأخيرة
function showLoveMessage() {
    const loveMessage = document.getElementById("loveMessage");
    loveMessage.style.display = "block"; // عرض الرسالة
    setTimeout(() => {
        loveMessage.style.display = "none"; // إخفاء الرسالة بعد 3 ثواني
    }, 300000000);
}

// العودة للصفحة الأولى
function goBackToStart() {
    goToPage(1);
}

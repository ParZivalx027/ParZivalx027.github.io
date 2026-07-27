document.addEventListener("DOMContentLoaded", function() {
    
    // 1. افکت ماشین تحریر (Typewriter) برای عنوان شغلی
    const titleElement = document.getElementById("typewriter-text");
    const textToType = "دانشجوی آمار دانشگاه تهران";
    let index = 0;

    function typeWriter() {
        if (index < textToType.length) {
            titleElement.innerHTML += textToType.charAt(index);
            index++;
            setTimeout(typeWriter, 100); // سرعت تایپ (میلی‌ثانیه)
        }
    }
    
    // شروع تایپ بعد از نیم ثانیه
    setTimeout(typeWriter, 500);

    // 2. انیمیشن نمایان شدن المان‌ها هنگام اسکرول (Scroll Reveal)
    const reveals = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const elementVisible = 100; // فاصله‌ای از پایین صفحه که انیمیشن شروع می‌شود

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("active");
            }
        });
    }

    // بررسی انیمیشن در لحظه لود صفحه و هنگام اسکرول
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // برای المان‌هایی که در همان ابتدای صفحه هستند
});
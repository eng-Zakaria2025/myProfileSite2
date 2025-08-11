// ملف script.js للتحكم في القائمة المتحركة وأشرطة المهارات

// قائمة الـ Burger menu للأجهزة الصغيرة
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  burger.classList.toggle('toggle');
});

// تحريك أشرطة المهارات عند وصولها للعرض
function animateSkills() {
  const skillProgress = document.querySelectorAll('.skill-progress');
  skillProgress.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.width = width;
    }, 100);
  });
}

window.addEventListener('scroll', () => {
  const skillsSection = document.getElementById('skills');
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom >= 0) {
    animateSkills();
  }
});

window.addEventListener('load', () => {
  const skillsSection = document.getElementById('skills');
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight) {
    animateSkills();
  }
});

// تفعيل زر burger بشكل أنيق
burger.addEventListener('click', () => {
  burger.classList.toggle('toggle');
});

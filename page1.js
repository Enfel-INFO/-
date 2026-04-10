 const images = document.querySelectorAll('.zoomable');
  const viewer = document.getElementById('fullscreenViewer');
  const fullscreenImg = document.getElementById('fullscreenImage');

  images.forEach(img => {
    img.addEventListener('click', () => {
      fullscreenImg.src = img.src;
      viewer.style.display = 'flex';
    });
  });

  // عند الضغط على الصورة أو الخلفية، تُغلق
  viewer.addEventListener('click', () => {
    viewer.style.display = 'none';
    fullscreenImg.src = '';
  });
  const cards = document.querySelectorAll('.cart');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      } else {
        entry.target.classList.remove('animate'); // حتى تكرر الحركة عند العودة
      }
    });
  }, {
    threshold: 0.5
  });

  cards.forEach(card => {
    observer.observe(card);
  });

  
  const showMoreBtn = document.getElementById("showMoreBtn");
  const showLessBtn = document.getElementById("showLessBtn");

  showMoreBtn.addEventListener("click", function () {
    // عرض الصور الإضافية
    document.querySelectorAll(".portfolio-item.hidden").forEach(function (item) {
      item.classList.remove("hidden");
    });

    // تبديل الأزرار
    showMoreBtn.classList.add("hidden");
    showLessBtn.classList.remove("hidden");

    // تمرير الصفحة إلى أول صورة إضافية
    const firstExtra = document.getElementById("firstExtra");
    if (firstExtra) {
      firstExtra.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  showLessBtn.addEventListener("click", function () {
    const allItems = document.querySelectorAll(".portfolio-item");
    allItems.forEach(function (item, index) {
      if (index >= 8) {
        item.classList.add("hidden");
      }
    });

    showMoreBtn.classList.remove("hidden");
    showLessBtn.classList.add("hidden");

    // ترجع للجزء العلوي من القائمة
    document.getElementById("portfolio").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function toggleMenu() {
  document.querySelector(".nav ul").classList.toggle("active");
}
document.querySelectorAll(".nav ul li a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".nav ul").classList.remove("active");
  });
});
  
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150; // لتعويض ارتفاع القائمة
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});



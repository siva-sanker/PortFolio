const greetings = ["Hello", "Hola", "Bonjour", "Namaste", "Salaam", "Konnichiwa", "Ciao", "Hallo"];
let helloIndex = 0;
let charIndex = 0;
let currentGreeting = "";
let isDeleting = false;
const typedElement = document.getElementById("typed-hello");

function typeGreeting() {
  if (!isDeleting) {
    // Typing
    currentGreeting = greetings[helloIndex].substring(0, charIndex + 1);
    charIndex++;
    typedElement.textContent = currentGreeting;
    if (charIndex === greetings[helloIndex].length) {
      // Pause at full word
      setTimeout(() => {
        isDeleting = true;
        typeGreeting();
      }, 1000);
      return;
    }
  } else {
    // Deleting
    currentGreeting = greetings[helloIndex].substring(0, charIndex - 1);
    charIndex--;
    typedElement.textContent = currentGreeting;
    if (charIndex === 0) {
      isDeleting = false;
      helloIndex = (helloIndex + 1) % greetings.length;
    }
  }
  setTimeout(typeGreeting, isDeleting ? 100 : 200);
}

// Start typing
document.addEventListener("DOMContentLoaded", typeGreeting);


let scrollAmount = 0;

function slideProjects(direction) {
  const slider = document.getElementById("projectSlider");
  const card = slider.querySelector(".project-card");
  const cardWidth = card.offsetWidth + 20; // card + gap

  slider.scrollBy({
    left: direction * cardWidth,
    behavior: "smooth"
  });
}

function openPdf(){
  window.open('./resume/Siva_Sanker.pdf','_blank');
}


const ctx = document.getElementById('skillsChart').getContext('2d');
new Chart(ctx, {
  type: 'radar',
  data: {
    labels: ['HTML', 'CSS', 'SQL', 'Python', 'PHP', 'JavaScript', 'React', 'Bootstrap', 'Angular', 'Git', 'Docker'],
    datasets: [{
      label: 'Proficiency (%)',
      data: [90, 85, 80, 88, 75, 82, 78, 85, 70, 80, 65],
      backgroundColor: 'rgba(255, 215, 0, 0.2)',   // Gold transparent fill
      borderColor: 'rgba(255, 69, 58, 1)',         // Strong red border
      pointBackgroundColor: [
        '#FFD700', '#FF6347', '#FFA500', '#DC143C', '#B22222',
        '#FF4500', '#CD5C5C', '#FF8C00', '#E9967A', '#FF0000', '#FFDAB9'
      ], // Different shades for each skill point
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#FFD700', // Gold when hovered
      borderWidth: 2
    }]
  },
options: {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    r: {
      angleLines: { color: 'rgba(255,215,0,0.3)' }, // gold
      grid: { color: 'rgba(255,69,58,0.2)' },       // soft red
      ticks: { color: '#FFD700', backdropColor: 'transparent' }, // gold ticks
      pointLabels: { color: '#FFD700', font: { weight: 'bold' } },
      suggestedMin: 0,
      suggestedMax: 100
    }
  },
  plugins: {
    legend: { labels: { color: '#FFD700' } }
  }
}
});



function openLightbox(imgElement) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = imgElement.src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
});


const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target); // Animate only once
    }
  });
}, { threshold: 0.2 }); // Trigger when 20% visible

revealElements.forEach(el => observer.observe(el));


document.addEventListener("DOMContentLoaded", () => {
  const funFact = document.querySelector(".fun-fact");
  setTimeout(() => {
    funFact.classList.add("active");
  }, 1600); // Delay for a nice fade-in
});

document.getElementById('contact-text').onclick = () => {
    // Create toast container if it doesn't exist
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.position = 'fixed';
        container.style.bottom = '30px';
        container.style.right = '30px';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.innerText = 'Mail it!';
    toast.style.background = '#ff4d4d';
    toast.style.color = 'white';
    toast.style.padding = '12px 20px';
    toast.style.marginTop = '10px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    toast.style.transition = 'all 0.5s ease';

    // Append toast
    container.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 50);

    // Animate out after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        // Remove from DOM after transition
        toast.addEventListener('transitionend', () => {
            toast.remove();
        });
    }, 3000);
};

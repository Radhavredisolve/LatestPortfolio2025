// // Handle newsletter form submission
// document.getElementById("newsletter-form").addEventListener("submit", function (e) {
//   e.preventDefault();
//   const email = e.target.querySelector("input").value;
//   alert(`Thank you for subscribing, ${email}!`);
//   e.target.reset();
// });


// // Animate cards on scroll
// const cards = document.querySelectorAll(".feature-card");

// const observer = new IntersectionObserver(entries => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add("fade-in");
//     }
//   });
// });

// cards.forEach(card => observer.observe(card));


// document.addEventListener('DOMContentLoaded', () => {
//   const track = document.querySelector('.carousel-track');
//   const leftArrow = document.querySelector('.carousel-arrow.left');
//   const rightArrow = document.querySelector('.carousel-arrow.right');

//   if (!track || !leftArrow || !rightArrow) {
//     console.error("Carousel elements not found!");
//     return;
//   }

//   const card = track.querySelector('.project-card');
//   const gap = 20; // match CSS gap
//   const scrollAmount = card.offsetWidth + gap;

//   leftArrow.addEventListener('click', () => {
//     track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
//   });

//   rightArrow.addEventListener('click', () => {
//     track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
//   });
// });


// Navigation and Section Handling

function showSection(sectionId) {
    // STEP 1: Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // STEP 2: Show target section
    const targetSection = document.getElementById(sectionId);
    targetSection.classList.add('active');

    // STEP 3: Update navigation
    updateActiveNavLink(sectionId);

    // STEP 4: Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // STEP 5: Close mobile menu
    // Bootstrap collapse logic here
}

function updateActiveNavLink(sectionId) {
    // Remove active from all links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Add active to current link
    navLinks.forEach(link => {
        const onclickAttr = link.getAttribute('onclick');
        if (onclickAttr.includes(`'${sectionId}'`)) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', function() {
    const navbar = document.getElementById('nav-bar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');  // Add shadow
    } else {
        navbar.classList.remove('scrolled');
    }
});


window.scrollTo({
    top: 0,
    behavior: 'smooth'  // Creates smooth animation
});



//chat bot functionality

function getBotResponse(message) {
  const msg = message.toLowerCase().trim();

  // Check if message matches navigation keywords
  if (msg.includes('home')) return botResponses.home;
  if (msg.includes('about')) return botResponses.about;
  if (msg.includes('experience')) return botResponses.experience;
  if (msg.includes('skills')) return botResponses.skills;
  if (msg.includes('projects')) return botResponses.projects;
  if (msg.includes('blogs')) return botResponses.blogs;
  if (msg.includes('contact')) return botResponses.contact;

  return botResponses[msg] || botResponses.default;
}


function appendMessage(sender, text) {
  const message = document.createElement('div');
  message.classList.add('message', sender);

  const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  message.innerHTML = `<span class="text">${text}</span> <span class="time">${time}</span>`;

  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}



function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if(section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}






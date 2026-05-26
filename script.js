/* ==========================================================================
   THEME MANAGER
   ========================================================================== */

const themeToggleBtn = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

// Initialize Theme
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlEl.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggleBtn.addEventListener('click', () => {
  const newTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  const icon = themeToggleBtn.querySelector('i');
  if (theme === 'dark') {
    icon.className = 'fa-solid fa-sun';
  } else {
    icon.className = 'fa-solid fa-moon';
  }
}

/* ==========================================================================
   NAVIGATION MOBILE MENU & SMOOTH SCROLLS
   ========================================================================== */

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  const icon = menuToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

// Close nav menu on links click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    const icon = menuToggle.querySelector('i');
    icon.className = 'fa-solid fa-bars';
  });
});

/* ==========================================================================
   CURSOR GLOW FOLLOWER
   ========================================================================== */

const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

/* ==========================================================================
   DYNAMIC TYPING ANIMATION (HERO)
   ========================================================================== */

const words = ["Data Analyst.", "Python Developer.", "Power BI Specialist.", "Problem Solver."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingText = document.getElementById('typingText');

function type() {
  const currentWord = words[wordIndex];
  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = 100;
  if (isDeleting) {
    typeSpeed /= 2;
  }

  if (!isDeleting && charIndex === currentWord.length) {
    typeSpeed = 2000; // Pause at end of word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeSpeed = 500; // Pause before typing next word
  }

  setTimeout(type, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(type, 1000);
});

/* ==========================================================================
   CANVAS NODE NETWORK PARTICLE ANIMATION (HERO BG)
   ========================================================================== */

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const particleCount = 65;
const connectionDistance = 110;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 0.8 - 0.4;
    this.speedY = Math.random() * 0.8 - 0.4;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Bounce off walls
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }

  draw() {
    const isDark = htmlEl.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.45)' : 'rgba(99, 102, 241, 0.2)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  for (let i = 0; i < particleCount; i++) {
    particlesArray.push(new Particle());
  }
}

function connectParticles() {
  const isDark = htmlEl.getAttribute('data-theme') === 'dark';
  const lineColor = isDark ? 'rgba(6, 182, 212, 0.06)' : 'rgba(99, 102, 241, 0.05)';
  
  for (let a = 0; a < particlesArray.length; a++) {
    for (let b = a; b < particlesArray.length; b++) {
      let dx = particlesArray[a].x - particlesArray[b].x;
      let dy = particlesArray[a].y - particlesArray[b].y;
      let distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < connectionDistance) {
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1 - (distance / connectionDistance);
        ctx.beginPath();
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw();
  }
  
  connectParticles();
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

/* ==========================================================================
   SCROLL REVEAL OBSERVER & ACTIVE NAV LINK
   ========================================================================== */

const sections = document.querySelectorAll('.id-anchor, #hero');
const navItems = document.querySelectorAll('.nav-link');

const navObserverOptions = {
  root: null,
  threshold: 0.35,
  rootMargin: "-80px 0px 0px 0px"
};

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      let activeId = entry.target.id;
      
      // Handle hero special case
      if (activeId === 'hero') activeId = '';
      
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${activeId}`) {
          item.classList.add('active');
        }
      });
    }
  });
}, navObserverOptions);

sections.forEach(section => navObserver.observe(section));

// Reveal elements on scroll
const revealEls = document.querySelectorAll('.card-blur, .timeline-item, .project-card, .skill-category-card');
revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

/* ==========================================================================
   INTERACTIVE DATA PLAYFIELD WIDGET
   ========================================================================== */

// Simulated datasets
const datasets = {
  sales: [
    { label: "Electronics", val: 4200, trend: 15 },
    { label: "Clothing", val: 2800, trend: -5 },
    { label: "Home Decor", val: 3500, trend: 8 },
    { label: "Sports", val: 1900, trend: 20 },
    { label: "Books", val: 2500, trend: 12 }
  ],
  employees: [
    { label: "Tech Team", val: 380, trend: 5 },
    { label: "Design Dept", val: 240, trend: 2 },
    { label: "Marketing", val: 310, trend: -8 },
    { label: "Sales Ops", val: 450, trend: 15 },
    { label: "HR Team", val: 180, trend: 0 }
  ]
};

let activeDatasetKey = 'sales';
let currentDataset = JSON.parse(JSON.stringify(datasets.sales)); // Deep copy

const btnSales = document.getElementById('btnDatasetSales');
const btnEmployees = document.getElementById('btnDatasetEmployees');
const tableBody = document.getElementById('playfieldTableBody');
const tableHeader = document.querySelector('#playfieldTable thead tr');
const liveSvgChart = document.getElementById('liveSvgChart');
const playfieldMetrics = document.getElementById('playfieldMetrics');

btnSales.addEventListener('click', () => switchDataset('sales'));
btnEmployees.addEventListener('click', () => switchDataset('employees'));

function switchDataset(key) {
  activeDatasetKey = key;
  if (key === 'sales') {
    btnSales.classList.add('active');
    btnEmployees.classList.remove('active');
  } else {
    btnEmployees.classList.add('active');
    btnSales.classList.remove('active');
  }
  currentDataset = JSON.parse(JSON.stringify(datasets[key]));
  loadTable();
  updateVisuals();
}

function loadTable() {
  // Update Headers
  const isSales = activeDatasetKey === 'sales';
  tableHeader.innerHTML = isSales 
    ? `<th>Product Category</th><th>Monthly Sales ($)</th><th>YoY Growth (%)</th>`
    : `<th>Department Name</th><th>Monthly WorkHours</th><th>OT Variance (%)</th>`;
  
  // Update Rows
  tableBody.innerHTML = '';
  currentDataset.forEach((item, index) => {
    const row = document.createElement('tr');
    
    const labelCell = document.createElement('td');
    labelCell.textContent = item.label;
    
    const valCell = document.createElement('td');
    const valInput = document.createElement('input');
    valInput.type = 'number';
    valInput.value = item.val;
    valInput.addEventListener('input', (e) => {
      currentDataset[index].val = Number(e.target.value) || 0;
      updateVisuals();
    });
    valCell.appendChild(valInput);
    
    const trendCell = document.createElement('td');
    const trendInput = document.createElement('input');
    trendInput.type = 'number';
    trendInput.value = item.trend;
    trendInput.addEventListener('input', (e) => {
      currentDataset[index].trend = Number(e.target.value) || 0;
      updateVisuals();
    });
    trendCell.appendChild(trendInput);
    
    row.appendChild(labelCell);
    row.appendChild(valCell);
    row.appendChild(trendCell);
    tableBody.appendChild(row);
  });
}

function updateVisuals() {
  renderChart();
  renderMetrics();
}

function renderChart() {
  const isSales = activeDatasetKey === 'sales';
  const dataMax = Math.max(...currentDataset.map(d => d.val)) || 1;
  
  // Dimensions
  const w = 500;
  const h = 250;
  const paddingLeft = 60;
  const paddingRight = 30;
  const paddingTop = 40;
  const paddingBottom = 40;
  
  const chartWidth = w - paddingLeft - paddingRight;
  const chartHeight = h - paddingTop - paddingBottom;
  
  // Clear SVG
  liveSvgChart.innerHTML = '';
  
  // Create definitions (Gradients)
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  
  const barGrad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  barGrad.setAttribute('id', 'barGrad');
  barGrad.setAttribute('x1', '0%');
  barGrad.setAttribute('y1', '0%');
  barGrad.setAttribute('x2', '0%');
  barGrad.setAttribute('y2', '100%');
  
  const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop1.setAttribute('offset', '0%');
  stop1.setAttribute('stop-color', '#6366f1'); // Indigo
  
  const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop2.setAttribute('offset', '100%');
  stop2.setAttribute('stop-color', '#a855f7'); // Purple
  
  barGrad.appendChild(stop1);
  barGrad.appendChild(stop2);
  defs.appendChild(barGrad);
  liveSvgChart.appendChild(defs);
  
  // Draw Grid Lines & Y Axis Labels
  const gridCount = 4;
  for (let i = 0; i <= gridCount; i++) {
    const yVal = dataMax * (i / gridCount);
    const yPos = h - paddingBottom - (chartHeight * (i / gridCount));
    
    // Line
    const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    gridLine.setAttribute('x1', paddingLeft);
    gridLine.setAttribute('y1', yPos);
    gridLine.setAttribute('x2', w - paddingRight);
    gridLine.setAttribute('y2', yPos);
    gridLine.setAttribute('class', 'chart-grid');
    liveSvgChart.appendChild(gridLine);
    
    // Text Label
    const textLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textLabel.setAttribute('x', paddingLeft - 8);
    textLabel.setAttribute('y', yPos + 3);
    textLabel.setAttribute('text-anchor', 'end');
    textLabel.setAttribute('class', 'chart-text');
    textLabel.textContent = isSales ? `$${Math.round(yVal)}` : Math.round(yVal);
    liveSvgChart.appendChild(textLabel);
  }
  
  // Render Bars & X Axis Labels
  const barCount = currentDataset.length;
  const barSpacing = chartWidth / barCount;
  const barWidth = barSpacing * 0.65;
  
  currentDataset.forEach((item, index) => {
    const xPos = paddingLeft + (index * barSpacing) + (barSpacing - barWidth) / 2;
    const barHeight = (item.val / dataMax) * chartHeight;
    const yPos = h - paddingBottom - barHeight;
    
    // Render Bar
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', xPos);
    rect.setAttribute('y', yPos);
    rect.setAttribute('width', barWidth);
    rect.setAttribute('height', Math.max(barHeight, 2)); // Ensure at least 2px height visible
    rect.setAttribute('class', 'chart-bar');
    rect.setAttribute('rx', 3);
    
    // Bar tooltip / mouse actions
    const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    title.textContent = `${item.label}: ${isSales ? '$' + item.val : item.val}`;
    rect.appendChild(title);
    
    liveSvgChart.appendChild(rect);
    
    // Label
    const textLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textLabel.setAttribute('x', xPos + barWidth / 2);
    textLabel.setAttribute('y', h - paddingBottom + 16);
    textLabel.setAttribute('text-anchor', 'middle');
    textLabel.setAttribute('class', 'chart-text');
    
    // Truncate labels for mobile sizing
    const dispLabel = item.label.length > 10 ? item.label.substring(0, 8) + '..' : item.label;
    textLabel.textContent = dispLabel;
    liveSvgChart.appendChild(textLabel);
  });
  
  // Draw Base line
  const baseLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  baseLine.setAttribute('x1', paddingLeft);
  baseLine.setAttribute('y1', h - paddingBottom);
  baseLine.setAttribute('x2', w - paddingRight);
  baseLine.setAttribute('y2', h - paddingBottom);
  baseLine.setAttribute('class', 'chart-axis');
  liveSvgChart.appendChild(baseLine);
}

function renderMetrics() {
  const isSales = activeDatasetKey === 'sales';
  
  // Calculations
  const totalVal = currentDataset.reduce((sum, item) => sum + item.val, 0);
  const avgVal = Math.round(totalVal / currentDataset.length) || 0;
  const avgTrend = Math.round(currentDataset.reduce((sum, item) => sum + item.trend, 0) / currentDataset.length) || 0;
  
  playfieldMetrics.innerHTML = `
    <div class="metric-box">
      <span class="metric-label">${isSales ? 'Total Sales' : 'Total WorkHours'}</span>
      <span class="metric-val" style="color: var(--accent-indigo);">${isSales ? '$' + totalVal.toLocaleString() : totalVal.toLocaleString() + 'h'}</span>
    </div>
    <div class="metric-box">
      <span class="metric-label">Average Value</span>
      <span class="metric-val" style="color: var(--accent-purple);">${isSales ? '$' + avgVal.toLocaleString() : avgVal.toLocaleString() + 'h'}</span>
    </div>
    <div class="metric-box">
      <span class="metric-label">${isSales ? 'Avg YoY Growth' : 'Avg OT Variance'}</span>
      <span class="metric-val" style="color: ${avgTrend >= 0 ? '#27c93f' : '#ff5f56'}">${avgTrend}%</span>
    </div>
  `;
}

// Initial playground load
switchDataset('sales');

/* ==========================================================================
   CONTACT FORM & UTILS
   ========================================================================== */

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => {
    alert("Copied to clipboard: " + text);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
}

function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('formName').value;
  const email = document.getElementById('formEmail').value;
  const statusEl = document.getElementById('formStatus');

  statusEl.className = 'form-status';
  statusEl.textContent = 'Sending message...';

  // Simulate contact submit
  setTimeout(() => {
    statusEl.className = 'form-status success';
    statusEl.textContent = `Thank you, ${name}! Your mockup message has been logged successfully.`;
    document.getElementById('contactForm').reset();
  }, 1000);
}

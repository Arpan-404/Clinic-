
// Sample data (you can modify this or load from admin panel)
let teamData = [
    {
        id: 1,
        name: "Dr. Arpan Das",
        qualification: "BPT (Bachelor of Physiotherapy)",
        specialization: "Sports Physiotherapy & Rehabilitation",
        image: "team1.jpg"
    },
    {
        id: 2,
        name: "Dr. Apurba Das",
        qualification: "DPT (Doctor of Physical Therapy)",
        specialization: "Orthopedic & Manual Therapy",
        image: "team2.jpg"
    },
    {
        id: 3,
        name: "Dr. Jharna Das",
        qualification: "DPT (Doctor of Physical Therapy)",
        specialization: "Neurological Rehabilitation",
        image: "team3.jpg"
    }
];

let productsData = [
    {
        id: 1,
        name: "Lumbar Support Belt",
        description: "High-quality L-S belt for lower back support",
        price: "₹1,200",
        image: "product1.jpg"
    },
    {
        id: 2,
        name: "Cervical Collar",
        description: "Adjustable neck collar for cervical support",
        price: "₹800",
        image: "product2.jpg"
    },
    {
        id: 3,
        name: "Knee Brace",
        description: "Professional-grade knee brace for joint stability",
        price: "₹1,500",
        image: "product3.jpg"
    }
];

// Menu Toggle
function toggleMenu() {
    const menu = document.getElementById('nav-menu');
    menu.classList.toggle('active');
}

// Page Navigation
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    document.getElementById(pageName + '-page').classList.add('active');

    // Close menu
    document.getElementById('nav-menu').classList.remove('active');

    // Load page content
    if (pageName === 'team') {
        loadTeamPage();
    } else if (pageName === 'products') {
        loadProductsPage();
    }
}

// WhatsApp Functions
function contactWhatsApp() {
    const message = "Hello, I would like to know more about your physiotherapy services.";
    window.open(`https://wa.me/919641568109?text=${encodeURIComponent(message)}`, '_blank');
}

function bookAppointment() {
    const message = "Hello, I would like to book an appointment.";
    window.open(`https://wa.me/919641568109?text=${encodeURIComponent(message)}`, '_blank');
}

function bookWithDoctor(doctorName) {
    const message = `Hello, I would like to book an appointment with ${doctorName}.`;
    window.open(`https://wa.me/919641568109?text=${encodeURIComponent(message)}`, '_blank');
}

function inquireProduct(productName) {
    const message = `Hello, I'm interested in ${productName}.`;
    window.open(`https://wa.me/919641568109?text=${encodeURIComponent(message)}`, '_blank');
}

// Load Team Page
function loadTeamPage() {
    const teamGrid = document.getElementById('team-grid');
    teamGrid.innerHTML = '';

    teamData.forEach(member => {
        const teamCard = document.createElement('div');
        teamCard.className = 'team-card';
        teamCard.innerHTML = `
            <img src="${member.image}" alt="${member.name}" onerror="this.src='https://via.placeholder.com/300x250?text=${member.name}'">
            <div class="team-info">
                <h3>${member.name}</h3>
                <div class="qualification">${member.qualification}</div>
                <div class="specialization">${member.specialization}</div>
                <button class="appointment-btn" onclick="bookWithDoctor('${member.name}')">Book Appointment</button>
            </div>
        `;
        teamGrid.appendChild(teamCard);
    });
}

// Load Products Page
function loadProductsPage() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    productsData.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/250x200?text=${product.name}'">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="price">${product.price}</div>
                <button class="buy-btn" onclick="inquireProduct('${product.name}')">Buy Now</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Load data from localStorage if available
function loadStoredData() {
    const storedTeam = localStorage.getItem('teamData');
    const storedProducts = localStorage.getItem('productsData');

    if (storedTeam) {
        teamData = JSON.parse(storedTeam);
    }

    if (storedProducts) {
        productsData = JSON.parse(storedProducts);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadStoredData();
    loadTeamPage();
    loadProductsPage();
});

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const menu = document.getElementById('nav-menu');
    const menuBtn = document.querySelector('.menu-btn');

    if (!menu.contains(event.target) && !menuBtn.contains(event.target)) {
        menu.classList.remove('active');
    }
});

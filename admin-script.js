
// Admin credentials (you can change these)
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

// Admin Login
function adminLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('admin-dashboard').style.display = 'block';
        loadAdminData();
    } else {
        alert('Invalid credentials!');
    }
}

// Logout
function logout() {
    document.getElementById('login-section').style.display = 'flex';
    document.getElementById('admin-dashboard').style.display = 'none';
}

// Show Admin Section
function showAdminSection(section) {
    // Hide all sections
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(s => s.classList.remove('active'));

    // Remove active class from nav buttons
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.remove('active'));

    // Show selected section
    document.getElementById(`admin-${section}`).classList.add('active');
    event.target.classList.add('active');

    // Load section data
    if (section === 'team') {
        loadTeamManagement();
    } else if (section === 'products') {
        loadProductsManagement();
    }
}

// Load Admin Data
function loadAdminData() {
    // Load existing data from localStorage
    const storedTeam = localStorage.getItem('teamData');
    const storedProducts = localStorage.getItem('productsData');

    if (storedTeam) {
        teamData = JSON.parse(storedTeam);
    }

    if (storedProducts) {
        productsData = JSON.parse(storedProducts);
    }

    loadTeamManagement();
    loadProductsManagement();
}

// File Upload Functions
function uploadLogo(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            localStorage.setItem('clinicLogo', e.target.result);
            alert('Logo uploaded successfully!');
        };
        reader.readAsDataURL(file);
    }
}

function uploadHeroImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            localStorage.setItem('heroImage', e.target.result);
            alert('Hero image uploaded successfully!');
        };
        reader.readAsDataURL(file);
    }
}

// Save Clinic Settings
function saveClinicSettings() {
    const clinicName = document.getElementById('clinic-name-input').value;
    const tagline = document.getElementById('tagline-input').value;

    localStorage.setItem('clinicName', clinicName);
    localStorage.setItem('clinicTagline', tagline);

    alert('Clinic settings saved successfully!');
}

// Team Management
function loadTeamManagement() {
    const container = document.getElementById('team-management');
    container.innerHTML = '';

    teamData.forEach((member, index) => {
        const div = document.createElement('div');
        div.className = 'team-item';
        div.innerHTML = `
            <img src="${member.image}" alt="${member.name}" onerror="this.src='https://via.placeholder.com/100x100?text=${member.name}'">
            <div class="item-info">
                <h3>${member.name}</h3>
                <p>${member.qualification}</p>
                <p>${member.specialization}</p>
            </div>
            <div class="item-actions">
                <button onclick="editTeamMember(${index})" class="save-btn">Edit</button>
                <button onclick="deleteTeamMember(${index})" class="delete-btn">Delete</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function addTeamMember() {
    const name = prompt('Enter doctor name:');
    const qualification = prompt('Enter qualification:');
    const specialization = prompt('Enter specialization:');

    if (name && qualification && specialization) {
        const newMember = {
            id: Date.now(),
            name: name,
            qualification: qualification,
            specialization: specialization,
            image: `https://via.placeholder.com/300x250?text=${name}`
        };

        teamData.push(newMember);
        localStorage.setItem('teamData', JSON.stringify(teamData));
        loadTeamManagement();
    }
}

function editTeamMember(index) {
    const member = teamData[index];
    const name = prompt('Enter doctor name:', member.name);
    const qualification = prompt('Enter qualification:', member.qualification);
    const specialization = prompt('Enter specialization:', member.specialization);

    if (name && qualification && specialization) {
        teamData[index] = {
            ...member,
            name: name,
            qualification: qualification,
            specialization: specialization
        };

        localStorage.setItem('teamData', JSON.stringify(teamData));
        loadTeamManagement();
    }
}

function deleteTeamMember(index) {
    if (confirm('Are you sure you want to delete this team member?')) {
        teamData.splice(index, 1);
        localStorage.setItem('teamData', JSON.stringify(teamData));
        loadTeamManagement();
    }
}

// Products Management
function loadProductsManagement() {
    const container = document.getElementById('products-management');
    container.innerHTML = '';

    productsData.forEach((product, index) => {
        const div = document.createElement('div');
        div.className = 'product-item';
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/100x100?text=${product.name}'">
            <div class="item-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p><strong>${product.price}</strong></p>
            </div>
            <div class="item-actions">
                <button onclick="editProduct(${index})" class="save-btn">Edit</button>
                <button onclick="deleteProduct(${index})" class="delete-btn">Delete</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function addProduct() {
    const name = prompt('Enter product name:');
    const description = prompt('Enter product description:');
    const price = prompt('Enter product price:');

    if (name && description && price) {
        const newProduct = {
            id: Date.now(),
            name: name,
            description: description,
            price: price,
            image: `https://via.placeholder.com/250x200?text=${name}`
        };

        productsData.push(newProduct);
        localStorage.setItem('productsData', JSON.stringify(productsData));
        loadProductsManagement();
    }
}

function editProduct(index) {
    const product = productsData[index];
    const name = prompt('Enter product name:', product.name);
    const description = prompt('Enter product description:', product.description);
    const price = prompt('Enter product price:', product.price);

    if (name && description && price) {
        productsData[index] = {
            ...product,
            name: name,
            description: description,
            price: price
        };

        localStorage.setItem('productsData', JSON.stringify(productsData));
        loadProductsManagement();
    }
}

function deleteProduct(index) {
    if (confirm('Are you sure you want to delete this product?')) {
        productsData.splice(index, 1);
        localStorage.setItem('productsData', JSON.stringify(productsData));
        loadProductsManagement();
    }
}

// Initialize with sample data
let teamData = [
    {
        id: 1,
        name: "Dr. Arpan Das",
        qualification: "BPT (Bachelor of Physiotherapy)",
        specialization: "Sports Physiotherapy & Rehabilitation",
        image: "https://via.placeholder.com/300x250?text=Dr.+Arpan+Das"
    },
    {
        id: 2,
        name: "Dr. Apurba Das",
        qualification: "DPT (Doctor of Physical Therapy)",
        specialization: "Orthopedic & Manual Therapy",
        image: "https://via.placeholder.com/300x250?text=Dr.+Apurba+Das"
    },
    {
        id: 3,
        name: "Dr. Jharna Das",
        qualification: "DPT (Doctor of Physical Therapy)",
        specialization: "Neurological Rehabilitation",
        image: "https://via.placeholder.com/300x250?text=Dr.+Jharna+Das"
    }
];

let productsData = [
    {
        id: 1,
        name: "Lumbar Support Belt",
        description: "High-quality L-S belt for lower back support",
        price: "₹1,200",
        image: "https://via.placeholder.com/250x200?text=L-S+Belt"
    },
    {
        id: 2,
        name: "Cervical Collar",
        description: "Adjustable neck collar for cervical support",
        price: "₹800",
        image: "https://via.placeholder.com/250x200?text=Neck+Collar"
    },
    {
        id: 3,
        name: "Knee Brace",
        description: "Professional-grade knee brace for joint stability",
        price: "₹1,500",
        image: "https://via.placeholder.com/250x200?text=Knee+Brace"
    }
];

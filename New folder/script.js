const authModal = document.getElementById('authModal');
const closeModal = document.getElementById('closeModal');
const authTabs = document.querySelectorAll('.tab-btn');
const authForms = document.querySelectorAll('.auth-form');

document.getElementById('loginNavItem').addEventListener('click', () => {
  authModal.classList.add('active');
});
closeModal.addEventListener('click', () => {
  authModal.classList.remove('active');
});
authTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    authTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const tabName = tab.dataset.tab;
    authForms.forEach(form => {
      form.classList.remove('active');
      if (form.dataset.form === tabName) form.classList.add('active');
    });
  });
});

document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('click', () => {
    const feature = card.dataset.feature;
    alert(`Feature clicked: ${feature}`);
  });
});

const recentRoutesContainer = document.getElementById('recentRoutes');
const searchBtn = document.getElementById('searchBtn');
const busSearch = document.getElementById('busSearch');
const mockRoutes = [
  { number: '24B', destination: 'City Center' },
  { number: '42X', destination: 'Tech Park' },
  { number: '11A', destination: 'Central Station' }
];

searchBtn.addEventListener('click', () => {
  const query = busSearch.value.toLowerCase();
  recentRoutesContainer.innerHTML = '';
  const filtered = mockRoutes.filter(route =>
    route.number.toLowerCase().includes(query) ||
    route.destination.toLowerCase().includes(query)
  );
  if (filtered.length === 0) {
    recentRoutesContainer.innerHTML = '<p>No results found.</p>';
  } else {
    filtered.forEach(route => {
      const item = document.createElement('div');
      item.className = 'route-item';
      item.innerHTML = `
        <div class="route-icon"><i class="fas fa-bus"></i></div>
        <div class="route-info">
          <div class="route-number">${route.number}</div>
          <div class="route-destination">${route.destination}</div>
        </div>
      `;
      recentRoutesContainer.appendChild(item);
    });
  }
});

const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    alert(`Navigating to ${item.dataset.page} page.`);
  });
});

const profileItem = document.querySelector('.nav-item[data-page="profile"]');
const studentModal = document.getElementById('studentModal');

profileItem.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  profileItem.classList.add('active');
  studentModal.classList.add('active');
});

document.getElementById("studentLoginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const enrollment = document.getElementById("enrollmentNo").value.trim();
  const msg = document.getElementById("studentMessage");

  if (!name || !enrollment) {
    msg.textContent = "Please fill all fields.";
    msg.style.color = "red";
    return;
  }

  console.log("Student logged in:", { name, enrollment });
  msg.style.color = "green";
  msg.textContent = "Login successful!";
  this.reset();
});
const validUsers = [
  { phone: "9876543210", email: "test1@gmail.com" },
  { phone: "9123456789", email: "hello@example.com" }
];

let generatedOtp = null;
let resendTimer = null;

const sendOtpBtn = document.getElementById("sendOtpBtn");
const otpPhone = document.getElementById("otpPhone");
const otpEmail = document.getElementById("otpEmail");
const otpCode = document.getElementById("otpCode");
const otpSection = document.getElementById("otpSection");
const otpMsg = document.getElementById("otpMsg");

sendOtpBtn.addEventListener("click", () => {
  const phone = otpPhone.value.trim();
  const email = otpEmail.value.trim().toLowerCase();
  const found = validUsers.find(user => user.phone === phone && user.email === email);

  if (found) {
    generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log("OTP Generated:", generatedOtp); // Just for demo
    otpSection.style.display = "block";
    otpMsg.style.color = "green";
    otpMsg.textContent = "OTP sent successfully! Check console.";

    sendOtpBtn.textContent = "Login";
    sendOtpBtn.disabled = false;
    sendOtpBtn.onclick = function () {
      const enteredOtp = otpCode.value.trim();
      if (enteredOtp === generatedOtp) {
        otpMsg.style.color = "green";
        otpMsg.textContent = "Login successful!";
      } else {
        otpMsg.style.color = "red";
        otpMsg.textContent = "Incorrect OTP. Try again in 30 seconds.";
        otpSection.style.display = "none";
        sendOtpBtn.textContent = "Resend OTP";
        sendOtpBtn.disabled = true;
        otpCode.value = "";
        let countdown = 30;
        otpMsg.textContent = `Incorrect OTP. Resend available in ${countdown}s.`;
        resendTimer = setInterval(() => {
          countdown--;
          otpMsg.textContent = `Incorrect OTP. Resend available in ${countdown}s.`;
          if (countdown <= 0) {
            clearInterval(resendTimer);
            sendOtpBtn.disabled = false;
            otpMsg.textContent = "";
            sendOtpBtn.textContent = "Send OTP";
          }
        }, 1000);
      }
    };
  } else {
    otpMsg.style.color = "red";
    otpMsg.textContent = "Phone number or email not found.";
  }
});
const app = {
  elements: {
    busSearch: document.getElementById('busSearch'),
    searchBtn: document.getElementById('searchBtn'),
    recentRoutes: document.getElementById('recentRoutes'),
    authModal: document.getElementById('authModal'),
    studentModal: document.getElementById('studentModal'),
    closeModal: document.getElementById('closeModal'),
    loginForm: document.getElementById('loginForm'),
    signupForm: document.getElementById('signupForm'),
    otpLoginForm: document.getElementById('otpLoginForm'),
    studentLoginForm: document.getElementById('studentLoginForm'),
    loginNavItem: document.getElementById('loginNavItem'),
    navItems: document.querySelectorAll('.nav-item'),
    featureCards: document.querySelectorAll('.feature-card')
  },

  state: {
    isLoggedIn: false,
    currentUser: null,
    recentSearches: [],
    activeTab: 'home'
  },

  init() {
    this.loadUserPreferences();
    this.setupEventListeners();
    this.updateUI();
  },

  loadUserPreferences() {
    const savedUser = localStorage.getItem('currentUser');
    const savedSearches = localStorage.getItem('recentSearches');
    
    if (savedUser) {
      this.state.currentUser = JSON.parse(savedUser);
      this.state.isLoggedIn = true;
    }
    
    if (savedSearches) {
      this.state.recentSearches = JSON.parse(savedSearches);
    }
  },

  saveUserPreferences() {
    localStorage.setItem('currentUser', JSON.stringify(this.state.currentUser));
    localStorage.setItem('recentSearches', JSON.stringify(this.state.recentSearches));
  },

  setupEventListeners() {
    this.elements.busSearch.addEventListener('input', this.handleSearchInput.bind(this));
    this.elements.searchBtn.addEventListener('click', this.handleSearch.bind(this));
    this.elements.closeModal.addEventListener('click', () => this.closeModal());
    this.elements.loginNavItem.addEventListener('click', () => this.showModal('auth'));
    this.elements.loginForm.addEventListener('submit', this.handleLogin.bind(this));
    this.elements.signupForm.addEventListener('submit', this.handleSignup.bind(this));
    this.elements.otpLoginForm.addEventListener('submit', this.handleOtpLogin.bind(this));
    this.elements.studentLoginForm.addEventListener('submit', this.handleStudentLogin.bind(this));
    this.elements.navItems.forEach(item => {
      item.addEventListener('click', (e) => this.handleNavigation(e));
    });
    this.elements.featureCards.forEach(card => {
      card.addEventListener('click', (e) => this.handleFeatureClick(e));
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => this.handleTabChange(e));
    });
  },

  handleSearchInput(e) {
    const searchTerm = e.target.value.toLowerCase();
  },
  handleSearch() {
    const searchTerm = this.elements.busSearch.value.trim();
    if (searchTerm) {
      this.addRecentSearch(searchTerm);
      this.performSearch(searchTerm);
    }
  },

  addRecentSearch(term) {
    if (!this.state.recentSearches.includes(term)) {
      this.state.recentSearches.unshift(term);
      this.state.recentSearches = this.state.recentSearches.slice(0, 5);
      this.saveUserPreferences();
      this.updateRecentSearches();
    }
  },

  performSearch(term) {
    this.showLoadingState();
    setTimeout(() => {
      this.hideLoadingState();
      this.showSearchResults(term);
    }, 1000);
  },

  showLoadingState() {
    this.elements.searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    this.elements.searchBtn.disabled = true;
  },

  hideLoadingState() {
    this.elements.searchBtn.innerHTML = '<i class="fas fa-search"></i> Find My Bus';
    this.elements.searchBtn.disabled = false;
  },

  showSearchResults(term) {
    console.log(`Searching for: ${term}`);
  },

  async handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
      await this.loginUser(email, password);
      this.closeModal();
      this.showSuccessMessage('Welcome back!');
    } catch (error) {
      this.showErrorMessage('Login failed. Please try again.');
    }
  },

  async handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;

    if (password !== confirm) {
      this.showErrorMessage('Passwords do not match');
      return;
    }

    try {
      await this.registerUser(name, email, password);
      this.closeModal();
      this.showSuccessMessage('Account created successfully!');
    } catch (error) {
      this.showErrorMessage('Registration failed. Please try again.');
    }
  },

  async handleOtpLogin(e) {
    e.preventDefault();
    const phone = document.getElementById('otpPhone').value;
    const email = document.getElementById('otpEmail').value;

    try {
      await this.sendOtp(phone, email);
      this.showOtpSection();
      this.showSuccessMessage('OTP sent successfully!');
    } catch (error) {
      this.showErrorMessage('Failed to send OTP. Please try again.');
    }
  },

  async handleStudentLogin(e) {
    e.preventDefault();
    const name = document.getElementById('studentName').value;
    const enrollment = document.getElementById('enrollmentNo').value;

    try {
      await this.loginStudent(name, enrollment);
      this.closeModal();
      this.showSuccessMessage('Student access granted!');
    } catch (error) {
      this.showErrorMessage('Student login failed. Please check your details.');
    }
  },

  showModal(type) {
    const modal = type === 'auth' ? this.elements.authModal : this.elements.studentModal;
    modal.classList.add('active');
  },

  closeModal() {
    this.elements.authModal.classList.remove('active');
    this.elements.studentModal.classList.remove('active');
  },

  handleNavigation(e) {
    const page = e.currentTarget.dataset.page;
    this.state.activeTab = page;
    this.updateNavigation();
  },

  updateNavigation() {
    this.elements.navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.page === this.state.activeTab);
    });
  },

  handleFeatureClick(e) {
    const feature = e.currentTarget.dataset.feature;
    this.showFeatureContent(feature);
  },

  showFeatureContent(feature) {
    console.log(`Showing feature: ${feature}`);
  },

  handleTabChange(e) {
    const tab = e.currentTarget.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.auth-form').forEach(form => {
      form.classList.toggle('active', form.dataset.form === tab);
    });
  },

  showOtpSection() {
    document.getElementById('otpSection').style.display = 'block';
  },

  updateUI() {
    this.updateNavigation();
    this.updateRecentSearches();
    this.updateUserStatus();
  },

  updateRecentSearches() {
    if (this.state.recentSearches.length === 0) {
      this.elements.recentRoutes.innerHTML = '<p class="empty-state">Your recent journeys will appear here</p>';
      return;
    }

    this.elements.recentRoutes.innerHTML = this.state.recentSearches
      .map(search => `
        <div class="route-item">
          <i class="fas fa-history"></i>
          <span>${search}</span>
        </div>
      `)
      .join('');
  },

  updateUserStatus() {
    if (this.state.isLoggedIn) {
      this.elements.loginNavItem.innerHTML = '<i class="fas fa-user"></i><span> Profile</span>';
    } else {
      this.elements.loginNavItem.innerHTML = '<i class="fas fa-sign-in-alt"></i><span> Login</span>';
    }
  },

  showSuccessMessage(message) {
    console.log('Success:', message);
  },

  showErrorMessage(message) {
    console.log('Error:', message);
  },

  async loginUser(email, password) {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.state.isLoggedIn = true;
        this.state.currentUser = { email };
        this.saveUserPreferences();
        resolve();
      }, 1000);
    });
  },

  async registerUser(name, email, password) {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.state.isLoggedIn = true;
        this.state.currentUser = { name, email };
        this.saveUserPreferences();
        resolve();
      }, 1000);
    });
  },

  async sendOtp(phone, email) {
    return new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });
  },

  async loginStudent(name, enrollment) {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.state.isLoggedIn = true;
        this.state.currentUser = { name, enrollment, type: 'student' };
        this.saveUserPreferences();
        resolve();
      }, 1000);
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
// Function to send the driver's current location to your server (NGROK endpoint)
function sendLocation(lat, lon) {
  fetch(' https://1034-2405-201-3004-50c3-94ef-a87-a976-6e29.ngrok-free.app/location', {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json',
      },
      body: JSON.stringify({ lat: lat, lon: lon })
  })
  .then(response => response.json())
  .then(data => {
      console.log('Location sent successfully:', data);
  })
  .catch(error => {
      console.log('Error sending location:', error);
  });
}
// Initial coordinates (can be set to a starting position)
let busLat = 23.187886525409475;
let busLon = 77.42764361804119;

// Initialize the map centered on the initial bus location
var map = L.map('map').setView([busLat, busLon], 13);

// Add OpenStreetMap tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Add marker for the bus
var marker = L.marker([busLat, busLon]).addTo(map);
marker.bindPopup("<b>Bus is here!</b>").openPopup();

// Function to fetch the current GPS location from your NGROK endpoint
function fetchBusLocation() {
    fetch(' https://1034-2405-201-3004-50c3-94ef-a87-a976-6e29.ngrok-free.app/location')  // Your NGROK URL
        .then(response => response.json())
        .then(data => {
            // Assuming the returned JSON has 'lat' and 'lon' keys
            busLat = data.lat;
            busLon = data.lon;

            // Update the marker position and recenter the map
            marker.setLatLng([busLat, busLon]);
            map.setView([busLat, busLon]);
        })
        .catch(error => {
            console.log('Error fetching bus location:', error);
        });
}

// Fetch the bus location every 2 seconds
setInterval(fetchBusLocation, 2000);  // Adjust the interval as needed
// When the "Send Location" button is clicked, get the driver's location
document.getElementById('sendLocation').addEventListener('click', function() {
  if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function(position) {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          sendLocation(lat, lon); // Send the location to the server
      }, function(error) {
          console.log('Error getting location:', error);
      });
  } else {
      alert('Geolocation is not supported by this browser.');
  }
});

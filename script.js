// ==================== REGISTER POPUP ====================
const registerPopup = document.getElementById("registerPopup");
const registerBtn = document.querySelector(".register-btn");
const closeRegister = document.getElementById("closePopup");

// Open register popup
registerBtn.addEventListener("click", () => {
    registerPopup.style.display = "flex";
});

// Close register popup
closeRegister.addEventListener("click", () => {
    registerPopup.style.display = "none";
});


// ==================== SIGN-UP POPUP ====================
const signupPopup = document.getElementById("signupPopup");
const openSignupLink = document.querySelector(".create-account a"); // Create new account
const closeSignup = document.getElementById("closeSignup");

// Open signup popup
openSignupLink.addEventListener("click", (e) => {
    e.preventDefault();
    signupPopup.style.display = "flex";
    registerPopup.style.display = "none";  // hide register popup
});

// Close signup popup
closeSignup.addEventListener("click", () => {
    signupPopup.style.display = "none";
});


// ==================== SWITCH: SIGN-UP → REGISTER ====================
const openLoginLink = document.getElementById("openLoginLink"); // "Log in" link inside signup

openLoginLink.addEventListener("click", (e) => {
    e.preventDefault();
    signupPopup.style.display = "none";
    registerPopup.style.display = "flex";
});


// ==================== CLOSE WHEN CLICKED OUTSIDE ====================
window.addEventListener("click", (e) => {
    if (e.target === registerPopup) registerPopup.style.display = "none";
    if (e.target === signupPopup) signupPopup.style.display = "none";
});




    const userIcon = document.getElementById("userIcon");
    const accountMenu = document.getElementById("accountMenu");

    // Toggle Menu on User click
    userIcon.addEventListener("click", () => {
        accountMenu.style.display =
            accountMenu.style.display === "flex" ? "none" : "flex";
    });

    // Heart → Wishlist
    document.getElementById("heartIcon").addEventListener("click", () => {
        window.location.href = "wishlist.html";
    });

    // Cart → Cart Page
    document.getElementById("cartIcon").addEventListener("click", () => {
        window.location.href = "cart.html";
    });

    // Bell → Notifications
    document.getElementById("bellIcon").addEventListener("click", () => {
        window.location.href = "notifications.html";
    });


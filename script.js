document.addEventListener("DOMContentLoaded", function () {
  document.body.classList.add("loaded");

  const searchButton = document.querySelector(".search-bar button");
  const searchInput = document.querySelector(".search-bar input");

  if (searchInput) {
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        searchButton.click();
      }
    });
  }

  if (searchButton && searchInput) {
    searchButton.addEventListener("click", function () {
      const query = searchInput.value.trim();
      if (query) {
        alert(`Search for: ${query}`);
      } else {
        alert("Please enter a search term.");
      }
    });
  }

  const loginForm = document.querySelector("#login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = document.querySelector("#email").value.trim();
      const password = document.querySelector("#password").value.trim();

      if (!email || !password) {
        alert("Please fill in both email/mobile number and password.");
        return;
      }

      const emailKey = email.toLowerCase();
      let displayName = localStorage.getItem(`userName_${emailKey}`);
      if (!displayName) {
        displayName = deriveDisplayName(email);
      }
      localStorage.setItem("currentUser", emailKey);
      localStorage.setItem("currentUserContact", email);
      localStorage.setItem("displayName", displayName);
      alert(`Logged in as ${displayName}`);
      loginForm.reset();
      window.location.href = "index.html";
    });
  }

  const signupForm = document.querySelector("#signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.querySelector("#full-name").value.trim();
      const email = document.querySelector("#signup-email").value.trim();
      const password = document.querySelector("#signup-password").value.trim();
      const confirmPassword = document.querySelector("#confirm-password").value.trim();

      if (!name || !email || !password || !confirmPassword) {
        alert("Please complete all signup fields.");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
      }

      const emailKey = email.toLowerCase();
      localStorage.setItem(`userName_${emailKey}`, name);
      localStorage.setItem("currentUser", emailKey);
      localStorage.setItem("currentUserContact", email);
      localStorage.setItem("displayName", name);
      alert(`Account created for ${name}`);
      signupForm.reset();
      window.location.href = "index.html";
    });
  }

  function deriveDisplayName(value) {
    if (!value) return "User";
    const normalized = value.trim();
    if (normalized.includes("@")) {
      const first = normalized.split("@")[0];
      return first.charAt(0).toUpperCase() + first.slice(1);
    }
    if (/^\d+$/.test(normalized)) {
      return "User";
    }
    return normalized.charAt(0).toUpperCase() + normalized.slice(1);
  }

  function updateProfileUI() {
    const displayName = localStorage.getItem("displayName");
    const currentUser = localStorage.getItem("currentUser");
    const loginLink = document.querySelector(".login-link");
    const profileBlock = document.querySelector(".user-profile");
    const profileName = document.querySelector(".profile-name");
    const profileAvatar = document.querySelector(".profile-avatar");
    const profilePageLink = document.querySelector(".profile-link");
    const logoutButton = document.querySelector(".logout-button");

    if (displayName && profileBlock && profileName && profileAvatar && logoutButton) {
      profileName.textContent = `Hi, ${displayName}`;
      profileAvatar.textContent = displayName.charAt(0).toUpperCase();
      profileBlock.classList.remove("hidden");
      if (loginLink) loginLink.classList.add("hidden");
      if (profilePageLink) profilePageLink.classList.remove("hidden");

      logoutButton.addEventListener("click", function () {
        localStorage.removeItem("currentUser");
        localStorage.removeItem("displayName");
        localStorage.removeItem("currentUserContact");
        if (profilePageLink) profilePageLink.classList.add("hidden");
        updateProfileUI();
      });
    } else if (profileBlock) {
      if (profilePageLink) profilePageLink.classList.add("hidden");
      profileBlock.classList.add("hidden");
      if (loginLink) loginLink.classList.remove("hidden");
    }
  }

  function updateProfilePage() {
    const displayName = localStorage.getItem("displayName");
    const contact = localStorage.getItem("currentUserContact");
    const currentUser = localStorage.getItem("currentUser");
    const profileName = document.querySelector("#profile-name");
    const profileEmail = document.querySelector("#profile-email");
    const detailName = document.querySelector("#detail-name");
    const detailContact = document.querySelector("#detail-contact");
    const profileAvatarLarge = document.querySelector("#profile-avatar-large");

    if (!currentUser && (profileName || profileEmail || detailName || detailContact || profileAvatarLarge)) {
      window.location.href = "login.html";
      return;
    }

    if (displayName && profileName) {
      profileName.textContent = displayName;
    }
    if (contact && profileEmail) {
      profileEmail.textContent = contact;
    }
    if (displayName && detailName) {
      detailName.textContent = displayName;
    }
    if (contact && detailContact) {
      detailContact.textContent = contact;
    }
    if (displayName && profileAvatarLarge) {
      profileAvatarLarge.textContent = displayName.charAt(0).toUpperCase();
    }
  }

  updateProfileUI();
  updateProfilePage();
});

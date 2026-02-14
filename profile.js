document.addEventListener("DOMContentLoaded", () => {
  const profileName = document.querySelector("#sidebar-profile-name");
  const profileImage = document.querySelector("#sidebar-profile-pic");

  const firstNameInput = document.querySelector("input[name='firstName']");
  const lastNameInput = document.querySelector("input[name='lastName']");
  const emailInput = document.querySelector("input[name='email']");
  const imageInput = document.querySelector("#profilePic"); // Use specific ID

  // Load from localStorage on page load
  function loadProfileData() {
    const name = localStorage.getItem("profileName");
    const image = localStorage.getItem("profileImage");
    const email = localStorage.getItem("profileEmail") || localStorage.getItem("loggedInUser");

    // Set profile name in sidebar
    if (name) {
      profileName.textContent = name;
    } else if (email) {
      // If no full name, show email username
      const username = email.split('@')[0];
      profileName.textContent = username.charAt(0).toUpperCase() + username.slice(1);
    } else {
      profileName.textContent = "User";
    }

    // Set profile image
    if (image) {
      profileImage.src = image;
      console.log("Profile image loaded from localStorage");
    } else {
      console.log("No profile image in localStorage, using default");
    }

    // Set email input
    if (email) emailInput.value = email;

    // Split name into first and last for form inputs
    const split = name?.split(" ");
    if (split?.length > 1) {
      firstNameInput.value = split[0];
      lastNameInput.value = split[1];
    } else if (split?.length === 1) {
      firstNameInput.value = split[0];
    }
  }

  // Save on update click
  document.querySelector(".btn-update").addEventListener("click", (e) => {
    e.preventDefault();

    // Validation
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();

    if (!firstName) {
      alert("Please enter your first name");
      firstNameInput.focus();
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address");
      emailInput.focus();
      return;
    }

    const fullName = lastName ? `${firstName} ${lastName}` : firstName;

    localStorage.setItem("profileName", fullName);
    localStorage.setItem("profileEmail", email);

    // Update sidebar instantly with animation
    profileName.style.opacity = '0';
    setTimeout(() => {
      profileName.textContent = fullName;
      profileName.style.opacity = '1';
    }, 150);

    // Save image if uploaded
    if (imageInput.files.length > 0) {
      const file = imageInput.files[0];

      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload a valid image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const base64Image = reader.result;
        console.log("Image successfully loaded, saving to localStorage");
        localStorage.setItem("profileImage", base64Image);

        // Update both sidebar and form images immediately
        profileImage.src = base64Image;
        console.log("Profile image updated in sidebar");

        alert("Profile updated successfully!");
      };
      reader.onerror = () => {
        console.error("Failed to read image file");
        alert("Failed to upload image. Please try again.");
      };
      reader.readAsDataURL(file);
    } else {
      alert("Profile updated successfully!");
    }
  });

  // Cancel button just resets input values
  document.querySelector(".btn-cancel").addEventListener("click", (e) => {
    e.preventDefault();
    loadProfileData();
  });

  // Bookmark Section Load
  function loadBookmarks() {
    let bookmarks = [];
    try {
      bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    } catch (error) {
      console.error("Failed to load bookmarks:", error);
      bookmarks = [];
    }
    const bookmarkList = document.querySelector(".bookmark-list");
    bookmarkList.innerHTML = "";

    if (bookmarks.length === 0) {
      bookmarkList.innerHTML = "<p>No bookmarks yet.</p>";
      return;
    }

    bookmarks.forEach((bookmark, index) => {
      const listItem = document.createElement("li");
      listItem.className = "bookmark-card";
      listItem.innerHTML = `
          <img class="bookmark-image" src="${bookmark.urlToImage}" alt="News Image">
          <div class="bookmark-content">
              <div class="bookmark-title">${bookmark.title}</div>
              <div class="bookmark-source">${bookmark.source.name}</div>
              <a class="bookmark-link" href="${bookmark.url}" target="_blank">Read more</a>
          </div>
          <button class="remove-bookmark" data-index="${index}">Remove</button>
        `;
      bookmarkList.appendChild(listItem);
    });
  }

  document.querySelector(".bookmark-list").addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-bookmark")) {
      const index = event.target.getAttribute("data-index");
      try {
        const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
        bookmarks.splice(index, 1);
        localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
        loadBookmarks();
      } catch (error) {
        console.error("Failed to remove bookmark:", error);
        alert("Failed to remove bookmark. Please try again.");
      }
    }
  });

  // Sidebar menu switching
  document.querySelectorAll(".menu li").forEach(item => {
    item.addEventListener("click", function (e) {
      const sectionId = this.textContent.toLowerCase();
      document.querySelectorAll(".section").forEach(section => section.classList.remove("active"));
      document.getElementById(sectionId).classList.add("active");

      document.querySelectorAll(".menu li").forEach(li => li.classList.remove("active"));
      this.classList.add("active");

      if (sectionId === "bookmarks") loadBookmarks();
    });
  });

  // Initial load
  loadProfileData();
});
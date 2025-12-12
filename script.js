// Run on all pages after DOM load
document.addEventListener("DOMContentLoaded", function () {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf("/") + 1);

  if (page === "index.html" || page === "") {
    setupStartPage();
  } else if (page === "main.html") {
    setupMainPage();
  } else if (page === "portfolio.html") {
    setupPortfolioPage();
  } else if (page === "blog.html") {
    setupBlogPage();
  }
});

// Page 1: index.html
function setupStartPage() {
  const form = document.getElementById("startForm");
  const errorSpan = document.getElementById("loginError");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("userEmail").value.trim();
    const college = document.getElementById("collegeName").value.trim();

    // simple validation: email must contain "@"
    if (!email || !email.includes("@")) {  // <--- core check for "@"
      errorSpan.textContent = "Invalid email. Please include '@' in the email address.";
      return;
    }

    if (!college) {
      errorSpan.textContent = "College name cannot be empty.";
      return;
    }

    // clear error if everything is fine
    errorSpan.textContent = "";

    // store values
    localStorage.setItem("userEmail", email);
    localStorage.setItem("collegeName", college);

    // you can also derive a name from email if needed
    const nameFromEmail = email.split("@")[0] || "User";
    localStorage.setItem("userName", nameFromEmail);

    // redirect to main page
    window.location.href = "main.html";
  });
}


// Page 2: main.html
function setupMainPage() {
  const name = localStorage.getItem("userName") || "User";
  const college = localStorage.getItem("collegeName") || "";
  const welcome = document.getElementById("welcomeText");
  if (welcome) {
    welcome.textContent = "Welcome " + name + " from " + college + "!";
  }

  const form = document.getElementById("portfolioForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    localStorage.setItem("skills", document.getElementById("skills").value);
    localStorage.setItem("projects", document.getElementById("projects").value);
    localStorage.setItem("resume", document.getElementById("resume").value);

    window.location.href = "portfolio.html";
  });

  // Pre-fill if data exists
  if (localStorage.getItem("skills")) {
    document.getElementById("skills").value = localStorage.getItem("skills");
  }
  if (localStorage.getItem("projects")) {
    document.getElementById("projects").value = localStorage.getItem("projects");
  }
  if (localStorage.getItem("resume")) {
    document.getElementById("resume").value = localStorage.getItem("resume");
  }
}

// Page 3: portfolio.html
function setupPortfolioPage() {
  const name = localStorage.getItem("userName") || "Your Name";
  const college = localStorage.getItem("collegeName") || "Your College";

  document.getElementById("pName").textContent = name;
  document.getElementById("pCollege").textContent = college;

  const skillsText = localStorage.getItem("skills") || "";
  const skillsArr = skillsText.split(",").map(s => s.trim()).filter(Boolean);
  const skillsUl = document.getElementById("pSkills");
  skillsArr.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    skillsUl.appendChild(li);
  });

  const projectsText = localStorage.getItem("projects") || "";
  const projectsArr = projectsText.split("\n").map(p => p.trim()).filter(Boolean);
  const projUl = document.getElementById("pProjects");
  projectsArr.forEach(proj => {
    const li = document.createElement("li");
    li.textContent = proj;
    projUl.appendChild(li);
  });

  document.getElementById("pResume").textContent =
    localStorage.getItem("resume") || "";
}

// Page 4: blog.html
function setupBlogPage() {
  const form = document.getElementById("blogForm");
  const listDiv = document.getElementById("blogList");

  function loadBlogs() {
    listDiv.innerHTML = "";
    const blogsJSON = localStorage.getItem("blogs");
    if (!blogsJSON) return;
    const blogs = JSON.parse(blogsJSON);
    blogs.forEach((b, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "blog-item";
      wrapper.innerHTML = `
        <h3>${b.title}</h3>
        <p>${b.content}</p>
        <small>Blog #${index + 1}</small>
        <hr>
      `;
      listDiv.appendChild(wrapper);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const title = document.getElementById("blogTitle").value.trim();
    const content = document.getElementById("blogContent").value.trim();

    const blogsJSON = localStorage.getItem("blogs");
    let blogs = blogsJSON ? JSON.parse(blogsJSON) : [];
    blogs.push({ title, content });
    localStorage.setItem("blogs", JSON.stringify(blogs));

    form.reset();
    loadBlogs();
  });

  loadBlogs();
}
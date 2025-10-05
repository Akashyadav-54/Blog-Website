const postForm = document.getElementById("postForm");
const postsContainer = document.getElementById("postsContainer");
const postFormArea = document.querySelector(".post-form-area");
const navHome = document.getElementById("nav-home");
const navAll = document.getElementById("nav-all");

let posts = [];

postForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const author = document.getElementById("author").value.trim();
  const title = document.getElementById("title").value.trim();
  const summary = document.getElementById("summary").value.trim();
  const content = document.getElementById("content").value.trim();

  if (!author || !title || !summary || !content) return;

  const post = {
    id: Date.now(),
    author,
    title,
    summary,
    content,
    date: new Date().toLocaleDateString(),
  };

  posts.unshift(post);
  renderPosts();
  postForm.reset();
});

function renderPosts() {
  postsContainer.innerHTML = "";

  posts.forEach((post) => {
    const postDiv = document.createElement("div");
    postDiv.classList.add("post-summary");

    postDiv.innerHTML = `
      <h2>${post.title}</h2>
      <div class="post-meta">📅 ${post.date} | ✍ ${post.author}</div>
      <p class="summary-text"><strong>Summary:</strong> ${post.summary}</p>
      <button class="read-more-btn">Read More →</button>
      <div class="full-post-content" id="content-${post.id}">
        <p>${post.content.replace(/\n/g, "<br>")}</p>
        <span class="read-less-btn">Read Less ↑</span>
      </div>
    `;

    postsContainer.appendChild(postDiv);

    const fullContent = postDiv.querySelector(`#content-${post.id}`);
    const readMoreBtn = postDiv.querySelector(".read-more-btn");
    const readLessBtn = postDiv.querySelector(".read-less-btn");

    readMoreBtn.addEventListener("click", () => {
      fullContent.style.display = "block";
    });

    readLessBtn.addEventListener("click", () => {
      fullContent.style.display = "none";
    });
  });
}

// Navigation functionality
navHome.addEventListener("click", (e) => {
  e.preventDefault();
  navHome.classList.add("active");
  navAll.classList.remove("active");
  postFormArea.style.display = "block"; // Show form
  renderPosts(); // Show latest posts
});

navAll.addEventListener("click", (e) => {
  e.preventDefault();
  navAll.classList.add("active");
  navHome.classList.remove("active");
  postFormArea.style.display = "none"; // Hide form
  renderPosts(); // Show all posts
});

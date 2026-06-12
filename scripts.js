let allPosts = [];

async function loadPosts() {
  const loading = document.querySelector('#loading');

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');

    if (!response.ok) {
      throw new Error('Помилка сервера');
    }

    const data = await response.json();

    allPosts = data.slice(0, 10);

    renderPosts(allPosts);

    loading.style.display = 'none';

  } catch (error) {
    console.error(error);
    loading.textContent = 'Помилка завантаження';
  }
}

loadPosts();
const container = document.querySelector('#posts-container');
function renderPosts(list) {
  if (!container) return;

  const html = list
    .map(post => `
      <div class="post">
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      </div>
    `)
    .join('');

  container.innerHTML = html;
}
const searchInput = document.querySelector('#search-input');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const value = searchInput.value.toLowerCase();

    const filtered = allPosts.filter(post =>
      post.title.toLowerCase().includes(value)
    );

    renderPosts(filtered);
  });
}
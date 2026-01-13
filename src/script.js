
const HtmlTag = document.getElementById('htmlTag');
const Darktheme = document.getElementById('darkTheme');
const gridBox = document.getElementById("gridBox");

const activeBtn = document.querySelector('.active');
const allBtn = document.querySelector('.all');
const inactiveBtn = document.querySelector('.inactive');

let data = [];

/* ---------------- DARK THEME ---------------- */
Darktheme.addEventListener('click', () => {
  HtmlTag.classList.toggle('dark');

  Darktheme.src = Darktheme.src.includes('icon-moon')
    ? './public/images/icon-sun.svg'
    : './public/images/icon-moon.svg';
});

/* ---------------- FETCH DATA ---------------- */
async function fetchData() {
  try {
    const res = await fetch('/data.json');
    data = await res.json();

    renderCards();
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

/* ---------------- RENDER ---------------- */
function renderCards(filter='all') {
  gridBox.innerHTML = '';

  data.forEach((card, index) => {
    if (
      filter === 'active' && !card.isActive ||
      filter === 'inactive' && card.isActive
    ) return;

    gridBox.innerHTML += `
      <div class="closeSet p-2 pb-4 bg-white rounded-2xl border dark:bg-gray-500">
        <div class="flex gap-2">
          <img class="w-12 h-12" src="${card.logo}" alt="">
          <div>
            <h2 class="text-lg font-bold">${card.name}</h2>
            <h3 class="text-md">${card.description}</h3>
          </div>
        </div>

        <div class="mt-12 flex justify-between items-center">
          <button data-index="${index}"
            class="remove-btn px-2 rounded-full font-bold bg-white border hover:bg-yellow-400 dark:bg-gray-400">
            remove
          </button>

          <div data-index="${index}"
            class="toggle-btn w-9 h-5 p-0.5 rounded-3xl cursor-pointer
            ${card.isActive ? 'bg-yellow-400' : 'bg-gray-400'}">
            <span class="dot h-4 w-4 block rounded-full bg-white
            ${card.isActive ? 'translate-x-4' : ''} transition duration-400 ease-in-out"></span>
          </div>
        </div>
      </div>
    `;
  });
}

/* ---------------- EVENTS (DELEGATION) ---------------- */
gridBox.addEventListener('click', (e) => {
  const removeBtn = e.target.closest('.remove-btn');
  const toggleBtn = e.target.closest('.toggle-btn');

  // REMOVE
  if (removeBtn) {
    const index = removeBtn.dataset.index;
    data.splice(index, 1);
    renderCards(currentIndex);
  }

  // TOGGLE ACTIVE
  if (toggleBtn) {
    const index = toggleBtn.dataset.index;
    data[index].isActive = !data[index].isActive;
    renderCards(currentIndex);
  }
});

let currentIndex = 'all'

/* ---------------- FILTER BUTTONS ---------------- */

function setActive(btn) {
  [allBtn, activeBtn, inactiveBtn].forEach(b =>
    b.classList.replace('bg-red-400', 'bg-white')
  );
  btn.classList.replace('bg-white', 'bg-red-400');
}

allBtn.addEventListener('click', () => {
  currentIndex ='all'
  setActive(allBtn);
  renderCards();
});

activeBtn.addEventListener('click', () => {
  currentIndex = 'active'
  setActive(activeBtn);
  renderCards('active');
});

inactiveBtn.addEventListener('click', () => {
  currentIndex = 'inactive'
  setActive(inactiveBtn);
  renderCards('inactive');
});

/* ---------------- INIT ---------------- */
fetchData();





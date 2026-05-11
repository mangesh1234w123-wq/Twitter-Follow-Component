let body = document.body;
let themer = document.querySelector(".themer");
const followButtons = document.querySelectorAll(".follow-button");
const profiles = document.querySelectorAll(".profile");

themer.addEventListener("click", toggleTheme);

function toggleTheme() {
  if (body.className === "light-theme") {
    body.className = "dark-theme";
    themer.innerText = "Light";
  } else {
    body.className = "light-theme";
    themer.innerText = "Dark";
  }
}

followButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => followUnFollow(e.target));
});

profiles.forEach((p) => {
  p.addEventListener("click", (e) => {
    if (e.target.closest(".follow-button")) return;
    const name = p.dataset.name || p.querySelector('.display-name')?.innerText || '';
    const username = p.dataset.username || p.querySelector('.username')?.innerText || '';
    const url = `profile.html?name=${encodeURIComponent(name)}&username=${encodeURIComponent(username)}`;
    window.open(url, '_blank');
  });
});

function followUnFollow(button) {
  const profile = button.closest('.profile');
  const followersEl = profile.querySelector('.followers');
  let count = parseInt(followersEl?.innerText || '0', 10);
  const isNowFollowed = button.classList.toggle('followed');
  if (isNowFollowed) {
    button.innerText = 'Unfollow';
    followersEl.innerText = count + 10;
  } else {
    button.innerText = 'Follow';
    followersEl.innerText = Math.max(0, count - 10);
  }
}

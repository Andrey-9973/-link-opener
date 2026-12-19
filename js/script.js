const input = document.querySelector(".form-input");
const formBtn = document.querySelector(".form-btn");
const getBtn = document.querySelector(".get-btn");

function normalizeRedditUser(value) {
  value = value.trim();

  if (!value) return "";

  // Уже полная ссылка на Reddit-профиль
  if (/^https?:\/\/(www\.)?reddit\.com\/user\//i.test(value)) {
    return value;
  }

  // Если передали u/username
  value = value.replace(/^u\//i, "");

  // Если передали /user/username
  value = value.replace(/^\/?user\//i, "");

  // Если пришел просто ник
  return `https://www.reddit.com/user/${value}`;
}

formBtn.addEventListener("click", () => {
  const inputEdited = input.value
    .split("\n")
    .map((value) => normalizeRedditUser(value))
    .filter((value) => value !== "");

  inputEdited.forEach((link) => {
    window.open(link, "_blank");
  });
});

getBtn.addEventListener("click", async () => {
  const links = input.value
    .split("\n")
    .map((value) => normalizeRedditUser(value))
    .filter((value) => value !== "");

  const pages = [];

  for (const link of links) {
    const response = await fetch(link);
    const html = await response.text();

    pages.push(html);
  }

  console.log(pages);
});

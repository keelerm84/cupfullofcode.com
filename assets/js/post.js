// The mug beside a post drains as you read it.
const mug = document.querySelector("[data-mug]");
const article = document.querySelector("[data-article]");
const coffee = mug.querySelector(".coffee");
const label = mug.querySelector("[data-left]");
const more = mug.querySelector("[data-more]");
const minutes = Number(mug.dataset.minutes);
const bottom = Number(coffee.getAttribute("y")) + Number(coffee.getAttribute("height"));
const start = Number(coffee.getAttribute("height"));

const drain = () => {
  const box = article.getBoundingClientRect();
  const end = scrollY + box.bottom - innerHeight;
  const left = end <= 0 ? 1 : Math.min(1, Math.max(0, 1 - scrollY / end));
  coffee.setAttribute("height", start * left);
  coffee.setAttribute("y", bottom - start * left);
  const mins = Math.ceil(minutes * left);
  label.textContent = `${mins} minute${mins === 1 ? "" : "s"} left`;
  label.hidden = mins === 0;
  more.hidden = mins > 0;
};
addEventListener("scroll", drain, { passive: true });
addEventListener("resize", drain);
drain();

for (const block of document.querySelectorAll(".highlight")) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.querySelector("code").textContent);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Couldn't copy";
    }
    setTimeout(() => (button.textContent = "Copy"), 2000);
  });
  block.prepend(button);
}

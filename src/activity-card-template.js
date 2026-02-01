export default function cardTemplate({
  slug,
  title,
  label,
  current,
  previous,
}) {
  return `<div class="card-activity card-activity--${slug}">
            <div class="card-activity__info">
              <header class="card-activity__header">
                <h2>${title}</h2>
                <button class="ellipsis-btn" aria-label="More options" disabled>
                  <img
                    src="./images/icon-ellipsis.svg"
                    alt="more options"
                    class="ellipsis-icon"
                  />
                </button>
              </header>
              <div class="card-activity__stats">
                <p class="card-activity__current">${current}hrs</p>
                <p class="card-activity__previous">${label} - ${previous}hrs</p>
              </div>
            </div>
          </div>`;
}

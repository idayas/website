let h, w = null;
const styleVars = window.getComputedStyle(document.body)
const colors = ['rosewater', 'flamingo', 'pink', 'mauve', 'red', 'maroon', 'peach',
  'yellow', 'green', 'teal', 'sky', 'sapphire', 'blue', 'lavender']


const createStar = (num, color) => {
  const star = document.createElement("div")
  star.classList.add('star')
  star.style.opacity = Math.random() * .75
  const boxShadows = []
  for (let i = 0; i < num; i++) {
    const x = Math.floor(Math.random() * w)
    const y = Math.floor (Math.random() * h)
    boxShadows.push(`${x}px ${y}px 0 0 var(--${color})`)
  }
  star.style.boxShadow = boxShadows.join(",");
  return star
}

const createStarContainer = () => {
  const c = document.createElement('div');
  c.classList.add('star-container')
  document.body.appendChild(c)
}

const createStars = () => {
  h = window.innerHeight;
  w = window.innerWidth;
  const starCount = w / 10;

  const container = document.querySelector('.star-container');
  const frag = document.createDocumentFragment();

  for (let i = 0; i < colors.length; i++) {
    frag.appendChild(createStar(starCount, colors[i]))
  }

  container.innerHTML = ``;
  container.append(frag)
}


const debounce = (callback, wait) => {
  let timeoutId = null;
  return (...args) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => {
      callback(...args);
    }, wait)
  }
}

createStarContainer()
const debounceCreateStars = debounce(createStars, 100)
window.addEventListener("resize", debounceCreateStars)
createStars()

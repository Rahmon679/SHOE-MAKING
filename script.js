const courses = [
  {
    id: "first-pair",
    category: "Foundations",
    type: "Start here · Workshop",
    title: "Your First Pair: The Foundations",
    description: "Get to know the tools, materials, and simple techniques behind making a shoe from scratch.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=82",
    level: "Beginner",
    duration: "4 weeks",
    lessons: ["Meet your tools & materials", "How shoes are built: the anatomy", "Finding your fit & tracing a pattern", "Cutting with confidence", "Your first hand stitches", "Putting the pieces together", "Finishing edges & final touches"],
    tools: ["Utility knife & cutting mat", "Awl and waxed thread", "Ruler and pencil", "Leather or sturdy canvas", "A simple starter pattern"],
    project: "A wearable pair of simple slip-on shoes, made by you."
  },
  {
    id: "leather-basics",
    category: "Leather",
    type: "Leatherwork · Workshop",
    title: "Leather, Cut & Stitched",
    description: "Learn to choose, cut, shape, and hand-stitch leather for a beautiful everyday pair.",
    image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=900&q=82",
    level: "Beginner",
    duration: "5 weeks",
    lessons: ["Choosing beginner-friendly leather", "Reading the hide & planning your cuts", "Skiving and preparing edges", "Punching clean stitch holes", "Saddle stitch, slowly and neatly", "Assembling uppers & lining", "Conditioning and caring for leather"],
    tools: ["Leather knife or rotary cutter", "Self-healing cutting mat", "Leather awl & pricking iron", "Waxed thread and needles", "Vegetable-tanned leather"],
    project: "A hand-stitched leather house shoe with a soft, shaped upper."
  },
  {
    id: "everyday-sneakers",
    category: "Everyday",
    type: "Sneakers · Workshop",
    title: "Build Your Own Everyday Sneaker",
    description: "Make a comfortable, custom-fit sneaker and learn the basics of lasting and sole attachment.",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=82",
    level: "Beginner friendly",
    duration: "6 weeks",
    lessons: ["Sneaker anatomy & materials", "Measuring feet for comfort", "Adapting a beginner pattern", "Cutting canvas and lining", "Sewing a clean upper", "Lasting your upper", "Attaching and finishing the sole"],
    tools: ["Canvas or soft leather", "Beginner shoe last", "Heavy-duty needle & thread", "Shoe adhesive", "Rubber outsoles"],
    project: "A custom-fitted, canvas everyday sneaker in your chosen colors."
  },
  {
    id: "simple-sandals",
    category: "Everyday",
    type: "Sandals · Workshop",
    title: "A Summer Sandal, Made by Hand",
    description: "A satisfying first project: cut, shape, and stitch a comfortable pair of leather sandals.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=82",
    level: "Beginner",
    duration: "3 weeks",
    lessons: ["Sandals made simple: parts & fit", "Tracing a footbed from your own foot", "Cutting leather straps", "Shaping and smoothing the sole", "Adding buckles or an adjustable strap", "Attaching the upper to the footbed"],
    tools: ["Sole leather or cork footbeds", "Strap leather", "Sharp utility knife", "Contact adhesive", "Buckle set & hand tools"],
    project: "A perfectly personal pair of warm-weather leather sandals."
  },
  {
    id: "dress-shoes",
    category: "Leather",
    type: "Leatherwork · Workshop",
    title: "The Art of the Classic Dress Shoe",
    description: "Discover classic shoe construction and the small details that make a dress shoe feel special.",
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=82",
    level: "Intermediate",
    duration: "8 weeks",
    lessons: ["Classic styles & their construction", "Foot measurement and last selection", "Drafting a simple Oxford pattern", "Preparing and stitching the upper", "Lasting: shaping leather over a form", "Building the insole and midsole", "Attaching the outsole", "Burnishing and polishing"],
    tools: ["Shoe last in your size", "Pattern paper & French curves", "Leatherworking hand tools", "Sole leather & upper leather", "Edge dye and finishing wax"],
    project: "A timeless pair of hand-lasted, polished Oxford-style shoes."
  },
  {
    id: "design-finishing",
    category: "Finishing",
    type: "Design & finish · Studio",
    title: "Make It Yours: Design & Finish",
    description: "Explore color, material, form, and finishing details to make a shoe unmistakably your own.",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=82",
    level: "All levels",
    duration: "2 weeks",
    lessons: ["Finding references & sketching ideas", "Making a small material palette", "Planning color and contrast", "Adding details without overcomplicating", "Clean edges and lasting finishes", "Photographing and caring for your make"],
    tools: ["Sketchbook and pencil", "Leather or fabric offcuts", "Edge paint or burnishing wax", "Brushes and finishing cloth", "Your favorite pair to reimagine"],
    project: "A personal design plan and a refreshed, one-of-a-kind finish."
  }
];

function courseCard(course, index) {
  return `<article class="course-card" data-category="${course.category}">
    <a class="course-card-image" href="course.html?id=${course.id}" aria-label="View ${course.title}">
      <img src="${course.image}" alt="${course.title}" loading="lazy"><span class="course-level">${course.level}</span><span class="card-arrow" aria-hidden="true">↗</span>
    </a>
    <div class="course-card-body"><p class="course-type">${course.type}</p><h3><a href="course.html?id=${course.id}">${course.title}</a></h3><p class="course-description">${course.description}</p><div class="course-meta"><span>${course.duration}</span><a href="course.html?id=${course.id}">View class <span aria-hidden="true">↗</span></a></div></div>
  </article>`;
}

function renderCatalog() {
  const featured = document.querySelector("#featured-courses");
  const catalog = document.querySelector("#course-catalog");
  if (featured) featured.innerHTML = courses.slice(0, 3).map(courseCard).join("");
  if (!catalog) return;
  const count = document.querySelector("#course-count");
  const filters = document.querySelectorAll(".filter-chip");
  function applyFilter(category) {
    const visible = courses.filter(course => category === "All" || course.category === category);
    catalog.innerHTML = visible.map(courseCard).join("");
    if (count) count.textContent = `${String(visible.length).padStart(2, "0")} CLASSES`;
    filters.forEach(button => {
      const selected = button.dataset.filter === category;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }
  filters.forEach(button => button.addEventListener("click", () => applyFilter(button.dataset.filter)));
  applyFilter("All");
}

function renderCourseDetail() {
  const target = document.querySelector("#course-detail");
  if (!target) return;
  const courseId = new URLSearchParams(window.location.search).get("id");
  const course = courses.find(item => item.id === courseId);
  if (!course) {
    target.innerHTML = `<section class="not-found section-wrap"><p class="eyebrow">A little detour</p><h1>We couldn't find<br><em>that class.</em></h1><p>It may have moved. The studio is still open, though.</p><a class="button button-dark" href="courses.html">Browse all courses <span aria-hidden="true">↗</span></a></section>`;
    document.title = "Class not found — Form & Sole";
    return;
  }
  document.title = `${course.title} — Form & Sole`;
  target.innerHTML = `
    <div class="detail-hero section-wrap"><div class="detail-copy"><a class="back-link" href="courses.html">← All courses</a><p class="eyebrow">${course.type}</p><h1>${course.title.replace(": ", ":<br>")}</h1><p class="detail-intro">${course.description}</p><div class="detail-pills"><span>${course.level}</span><span>${course.duration}</span><span>Self-paced</span></div><a class="button button-dark" href="#lessons">Start learning <span aria-hidden="true">↗</span></a></div><div class="detail-image"><img src="${course.image}" alt="${course.title}" fetchpriority="high"></div></div>
    <section class="detail-body section-wrap"><div class="detail-main"><div class="detail-overview"><p class="eyebrow">Your workshop starts here</p><h2>Make something<br><em>worth keeping.</em></h2><p>${course.description} This class takes the mystery out of shoemaking with friendly guidance, practical demonstrations, and plenty of room to learn at your own pace. No previous experience is needed—just curiosity and a willingness to try.</p><h3>By the end, you’ll have</h3><p>${course.project}</p><h3>Gather your tools</h3><ul class="tool-list">${course.tools.map(tool => `<li>${tool}</li>`).join("")}</ul></div><div class="lesson-list" id="lessons"><p class="eyebrow">Your path, one step at a time</p><h2>Inside the <em>class.</em></h2>${course.lessons.map((lesson, index) => `<article class="lesson-row"><span>${String(index + 1).padStart(2, "0")}</span><h3>${lesson}</h3><span aria-hidden="true">↗</span></article>`).join("")}</div></div><aside class="detail-aside"><p class="eyebrow">Your class at a glance</p><div class="aside-fact"><span>Experience</span><strong>${course.level}</strong></div><div class="aside-fact"><span>Time to make</span><strong>${course.duration}</strong></div><div class="aside-fact"><span>Format</span><strong>Go at your pace</strong></div><div class="aside-fact"><span>Your project</span><strong>${course.project}</strong></div><a class="button button-dark button-full" href="mailto:hello@formandsole.com?subject=${encodeURIComponent(`I’m interested in ${course.title}`)}">Start learning <span aria-hidden="true">↗</span></a><p class="aside-note">Questions before you begin? <a href="contact.html">We’re happy to help.</a></p></aside></section>`;
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }));
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  const message = document.querySelector("#form-message");
  if (!form || !message) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const subject = encodeURIComponent(`Form & Sole inquiry: ${values.get("subject")}`);
    const body = encodeURIComponent(`From: ${values.get("name")} (${values.get("email")})\n\n${values.get("message")}`);
    message.textContent = "Your email app is opening with your note. We can’t wait to read it!";
    window.location.href = `mailto:hello@formandsole.com?subject=${subject}&body=${body}`;
  });
}

renderCatalog();
renderCourseDetail();
setupNavigation();
setupContactForm();

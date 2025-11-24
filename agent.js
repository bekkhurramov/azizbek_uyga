import { courses, featuredCourse, trendingCourses, webinars }from './main'
function renderCourses() {
    const box = document.getElementById("courseList");
    if (!box) return;
    box.innerHTML = "";
    courses.forEach(course => {
        box.innerHTML += `
            <div class="course-card">
                <img src="${course.image}" alt="${course.title}" class="course-img">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-teacher">${course.teacher}</p>
                <div class="course-rating">
                     ${course.rating} 
                    <span class="course-students">(${course.students})</span>
                </div>
                <div class="course-price">
                    <p class="price">$${course.price}</p>
                    <p class="old-price">$${course.oldPrice}</p>
                </div>
            </div>
        `;
    });
}

function renderTrending() {
    const bigBox = document.getElementById("featuredBox");
    const smallBox = document.getElementById("trendingBox");
    if (!bigBox || !smallBox) return;

    bigBox.innerHTML = `
        <div class="featured-card">
            <img src="${featuredCourse.image}" alt="Featured" class="featured-img">
            <div class="featured-overlay"></div>
            <div class="featured-text">
                <p class="featured-author">${featuredCourse.author}</p>
                <h3 class="featured-title">${featuredCourse.title}</h3>
            </div>
        </div>
    `;

    smallBox.innerHTML = "";
    trendingCourses.forEach(item => {
        smallBox.innerHTML += `
            <div class="trending-card">
                <div class="trending-img-box">
                    <img src="${item.image}" alt="${item.title}" class="trending-img">
                    <div class="trending-badges">
                        <span class="badge-teal">${item.badge}</span>
                        <span class="badge-purple">${item.discount}</span>
                    </div>
                </div>
                <div class="trending-content">
                    <h3 class="trending-title">${item.title}</h3>
                    <div class="trending-teacher">${item.teacher}</div>
                    <p class="trending-desc">${item.desc}</p>
                    <div class="trending-students">(${item.students})</div>
                    <div class="trending-price">
                        <span class="price">$${item.price}</span>
                        <span class="old-price">$${item.oldPrice}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

function renderWebinars() {
    const box = document.getElementById("webinarList");
    if (!box) return;
    box.innerHTML = "";
    webinars.forEach(item => {
        box.innerHTML += `
            <div class="webinar-card">
                <div class="webinar-img-box">
                    <img src="${item.image}" alt="${item.title}" class="webinar-img">
                    <div class="webinar-badges">
                        <span class="badge-teal">Best Seller</span>
                        <span class="badge-purple">20% OFF</span>
                    </div>
                </div>
                <div class="webinar-content">
                    <h3 class="webinar-title">${item.title}</h3>
                    <div class="webinar-teacher">${item.teacher}</div>
                    <p class="webinar-desc">${item.desc}</p>
                    <div class="webinar-price">
                        <span class="price">$${item.price}</span>
                        <span class="old-price">$${item.oldPrice}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

function renderAppLayout() {
    const appContainer = document.getElementById('app');
    if (!appContainer) {
        console.error("Ilova uchun asosiy element (#app) topilmadi!");
        return;
    }

    appContainer.innerHTML = `
        <header class="header">
            <div class="header-container">
                <div class="logo-box">
                    <img src="./img/logo.png" alt="Logo" class="logo-img">
                    <span class="logo-text">MyCourse.io</span>
                </div>
                <div class="search-box">
                    <input type="text" placeholder="Search for course">
                    <img src="./img/headerSearch.png" alt="Search">
                </div>
                <div class="header-right">
                    <img src="./img/arava.png" alt="Cart">
                    <button class="login-btn">Login</button>
                    <img src="./img/headerbutton.png" alt="Profile" class="profile-img">
                </div>
            </div>
        </header>
        <main>
            <section class="hero-section">
                <div class="hero-bg">
                    <div class="hero-text">
                        <h2>Learn something new everyday</h2>
                        <p>Become professionals and ready to join the world.</p>
                    </div>
                </div>
            </section>

            <section class="search-section">
                <p>What do you want to learn?</p>
                <div class="search-inputs">
                    <input type="text" placeholder="Find courses, skills, etc">
                    <input type="text" placeholder="Categories">
                    <input type="text" placeholder="Topic">
                    <button>Search</button>
                </div>
            </section>

            <section class="top-courses-section">
                <h2>Browse Our Top Courses</h2>
                <div class="course-filters">
                    <button>Design</button>
                    <button>Developer</button>
                    <button>Business</button>
                    <button>Marketing</button>
                    <button>Photography</button>
                </div>
                <div id="courseList" class="course-list"></div>
            </section>

            <section class="featured-trending-section">
                <div class="featured-box" id="featuredBox"></div>
                <div class="trending-box" id="trendingBox"></div>
            </section>

            <section class="webinar-section">
                <div id="webinarList"></div>
            </section>
        </main>

        <footer class="footer">
            <div class="footer-container">
                <img src="./img/logo1.png" alt="">
                <p>Empowering learners worldwide with the best courses from top professionals.</p>
            </div>
        </footer>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    renderAppLayout();
    renderCourses();
    renderTrending();
    renderWebinars();
});

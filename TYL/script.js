// ==========================================
// 1. 獨立出來的導覽列 HTML 結構
// ==========================================
const navbarHTML = `
<nav class="navbar">
    <div class="logo-group">
        <a href="index.html"><img src="logo.png" alt="CTFA Logo" class="logo-img"></a>
        <div class="vertical-divider"></div>
        <a href="index.html"><img src="fifa.png" alt="FIFA Logo" class="logo-img"></a>
    </div>
    
    <div class="menu-toggle" onclick="toggleMenu()">☰</div>
    
    <ul class="nav-links" id="nav-links">
        <li><a href="index.html">首頁</a></li>
        <li><a href="news.html">最新消息</a></li>
        <li><a href="register.html">註冊報名</a></li>
        <li><a href="rules.pdf" target="_blank">競賽規程</a></li>
        <li><a href="contact.html">聯絡我們</a></li>
    </ul>
</nav>
`;

// ==========================================
// 2. 網頁載入時，自動插入導覽列並標示當前頁面
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    // 將導覽列塞入佔位符
    const placeholder = document.getElementById('navbar-placeholder');
    if (placeholder) {
        placeholder.innerHTML = navbarHTML;
    }

    // 自動判斷目前網址，將對應的選單加上 active (黃色高亮)
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        // 如果是首頁 (空白或 index.html) 或是當前頁面名稱相符
        if (linkHref === currentPath || (currentPath === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
});

// ==========================================
// 3. 手機版選單開關邏輯
// ==========================================
function toggleMenu() {
    const nav = document.getElementById('nav-links');
    nav.classList.toggle('active');
}
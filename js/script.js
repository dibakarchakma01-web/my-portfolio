// 1. Select the theme toggle button from HTML
const themeToggleBtn = document.getElementById('theme-toggle');

// 2. Click event listener - বাটনটিতে ক্লিক করলে যা ঘটবে
themeToggleBtn.addEventListener('click', () => {
    // চেক করি বর্তমানে বডিতে dark-theme ক্লাস আছে কিনা
    if (document.body.classList.contains('dark-theme')) {
        // ডার্ক মোড থাকলে তা পরিবর্তন করে লাইট মোড সেট করব
        document.body.classList.remove('dark-theme');
        document.body.setAttribute('data-theme', 'light');
    } else {
        // লাইট মোড থাকলে তা পরিবর্তন করে আবার ডার্ক মোড করব
        document.body.classList.add('dark-theme');
        document.body.removeAttribute('data-theme');
    }
});
// ==========================================
// 2. Skills Tab Switcher Logic
// ==========================================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // ১. সব বাটন থেকে 'active' ক্লাস রিমুভ করো
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // ২. সব কন্টেন্ট ব্লক থেকে 'active' ক্লাস রিমুভ করো
        tabContents.forEach(content => content.classList.remove('active'));

        // ৩. বর্তমানে যে বাটন ক্লিক করা হয়েছে তাতে 'active' ক্লাস যোগ করো
        button.classList.add('active');
        
        // ৪. ক্লিক করা বাটনের 'data-tab' ভ্যালু অনুযায়ী সঠিক কন্টেন্ট এরিয়াটি বের করে তা একটিভ করো
        const targetTab = button.getAttribute('data-tab');
        document.getElementById(targetTab).classList.add('active');
    });
});
// ==========================================
// 3. Dynamic Portfolio Filtering Logic
// ==========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // ১. একটিভ ক্লাসের ভিজ্যুয়াল স্টেট পরিবর্তন
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // ২. ক্যাটাগরি ফিল্টারিং লজিক
        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');

            if (filterValue === 'all' || filterValue === itemCategory) {
                item.classList.remove('hide');
                item.classList.add('show');
            } else {
                item.classList.remove('show');
                item.classList.add('hide');
            }
        });
    });
});
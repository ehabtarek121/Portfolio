document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. ميزة التحكم في الـ Light/Dark Mode وحفظ الخيار في المتصفح
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // قراءة الثيم المحفوظ في المتصفح، وإذا لم يوجد، يتم تفعيل الـ Dark Mode تلقائياً كوضع افتراضي
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateIcon(savedTheme);

    // الاستماع لحدث الضغط على زر تغيير الثيم
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('portfolio-theme', nextTheme);
        updateIcon(nextTheme);
    });

    // دالة لتحديث شكل وألوان أيقونة الزرار (شمس أو قمر)
    function updateIcon(theme) {
        if (theme === 'light') {
            themeIcon.className = 'fa-solid fa-sun';
            themeIcon.style.color = '#eab308'; // لون أصفر ذهبي للشمس
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            themeIcon.style.color = '#94a3b8'; // لون رمادي هادئ للقمر
        }
    }


    // ==========================================================================
    // 2. التحكم في قائمة الموبايل (Mobile Responsive Toggle)
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    mobileToggle.addEventListener('click', () => {
        if(navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '60px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = '#0f172a'; // لون الخلفية ثابت متناسق مع النوافذ
            navLinks.style.padding = '1rem 0';
        }
    });


    // ==========================================================================
    // 3. التحكم في ظهور وإغلاق الـ Topology Modal
    // ==========================================================================
    const modal = document.getElementById('topology-modal');
    const viewLabBtns = document.querySelectorAll('.view-lab-btn');
    const closeModal = document.querySelector('.close-modal');

    // كود تشغيل الـ Modal (متاح لو قررت تفك الكومنت عنه مستقبلاً)
    // viewLabBtns.forEach(btn => {
    //     btn.addEventListener('click', (e) => {
    //         e.preventDefault();
    //         const labType = btn.getAttribute('data-lab');
    //         
    //         if(labType === 'sdwan') {
    //             document.getElementById('modal-title').innerText = "SD-WAN Core Orchestration Lab";
    //             document.getElementById('modal-desc').innerText = "Simulated via Cisco Modeling Labs (CML). Validated full smart-routing policies, edge vEdge templating configs, and direct multi-path failovers under packet loss variables.";
    //         }
    //         modal.style.display = 'flex';
    //     });
    // });

    // إغلاق الـ Modal عند الضغط على علامة الـ (X)
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // إغلاق الـ Modal إذا ضغط المستخدم في أي مكان خارج نافذة الـ Modal
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});
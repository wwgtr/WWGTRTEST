// ===================================================
// JavaScript لتحسين تجربة المستخدم والتفاعلية (Dark Mode Optimized)
// ===================================================

document.addEventListener('DOMContentLoaded', () => {
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    const body = document.body;

    // 0. منطق شاشة الترحيب (Splash Screen Logic)
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        // إخفاء الشاشة بعد 3 ثوانٍ
        setTimeout(() => {
            splashScreen.style.opacity = '0';
            splashScreen.style.visibility = 'hidden';
            // جعل محتوى الصفحة مرئياً بعد اختفاء الشاشة
            document.body.style.overflow = 'auto'; 
        }, 3000); // 3 ثوانٍ
        
        // إخفاء محتوى الصفحة أثناء عرض شاشة الترحيب
        document.body.style.overflow = 'hidden';
    }


    // 1. تفعيل التمرير السلس (Smooth Scrolling) لجميع الروابط الداخلية
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // حساب موضع التمرير مع مراعاة ارتفاع شريط التنقل الثابت (Navbar)
                const offsetTop = targetElement.offsetTop - navbarHeight;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. تفعيل الشريط الجانبي النشط (TOC Active Link)
    const tocLinks = document.querySelectorAll('.toc-link');
    // تحديد الأقسام التي سيتم مراقبتها
    const sections = document.querySelectorAll('.report-article section[id]');

    // وظيفة لتحديث الرابط النشط في شريط التنقل الجانبي
    const updateActiveLink = () => {
        let current = '';

        sections.forEach(section => {
            // 50px هامش إضافي لضمان التحديد قبل الوصول للقسم بالكامل
            const sectionTop = section.offsetTop - navbarHeight - 50; 
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        tocLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    // الاستماع لحدث التمرير لتحديث الرابط النشط
    window.addEventListener('scroll', updateActiveLink);
    // تحديث عند التحميل الأولي
    updateActiveLink();

    // 3. إضافة تأثير "الظهور عند التمرير" (Fade-in on Scroll)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // يبدأ الظهور عندما يكون 10% من العنصر مرئيًا
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // تفعيل تأثير الظهور (Fade-in)
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // إيقاف المراقبة بعد الظهور
            }
        });
    }, observerOptions);

    // تطبيق المراقبة على أقسام التقرير الرئيسية
    sections.forEach(section => {
        observer.observe(section);
    });

    // تطبيق المراقبة على العناصر في قسم الملفات
    document.querySelectorAll('.file-card').forEach(card => {
        observer.observe(card);
    });

    // 4. تطبيق تأثير الظهور على العناصر الأخرى
    document.querySelectorAll('.hero-content h1, .hero-content p, .hero-buttons, .conclusion-section h2, .esg-note').forEach(element => {
        observer.observe(element);
    });

    // 5. منطق الطمس والتركيز (Focus Blur Effect Logic)
    
    // العناصر التي نريد تطبيق تأثير التركيز عليها (الأقسام الفرعية وبطاقات الملفات)
    const focusableElements = document.querySelectorAll('.sub-section, .file-card');

    const handleFocusIn = (e) => {
        // نتحقق من أن العنصر ليس داخل شاشة الترحيب
        if (e.currentTarget.closest('#splash-screen')) return;

        // 1. تطبيق الطمس على الجسم بالكامل
        body.classList.add('blur-active-content');

        // 2. إزالة الطمس عن العنصر المحدد وجعله يطفو
        e.currentTarget.classList.add('focus-element');
    };

    const handleFocusOut = (e) => {
        // 1. إزالة الطمس عن الجسم
        body.classList.remove('blur-active-content');

        // 2. إزالة فئة التركيز عن العنصر
        e.currentTarget.classList.remove('focus-element');
    };

    focusableElements.forEach(element => {
        // للاستجابة لحركة الماوس (Hover) على سطح المكتب
        element.addEventListener('mouseenter', handleFocusIn);
        element.addEventListener('mouseleave', handleFocusOut);

        // للاستجابة للضغط (Touch) على الهاتف (يتم التعامل معها كـ click أو touchstart)
        // نستخدم 'touchstart' لتفعيل التأثير
        element.addEventListener('touchstart', (e) => {
            e.stopPropagation(); // منع انتشار الحدث إلى body
            
            // إزالة التركيز من أي عنصر آخر كان مركزاً عليه
            focusableElements.forEach(el => {
                if (el !== e.currentTarget) {
                    el.classList.remove('focus-element');
                }
            });
            
            // إذا كان العنصر غير مركز عليه، قم بتركيزه
            if (!e.currentTarget.classList.contains('focus-element')) {
                handleFocusIn(e);
            } else {
                // إذا كان مركزاً عليه بالفعل، اتركه مركزاً عليه حتى يتم النقر خارجاً
            }
        });
    });
    
    // إزالة التركيز عند النقر خارج العناصر المركزة
    document.addEventListener('touchstart', (e) => {
        if (!e.target.closest('.sub-section') && !e.target.closest('.file-card')) {
            const activeElement = document.querySelector('.focus-element');
            if (activeElement) {
                activeElement.classList.remove('focus-element');
                body.classList.remove('blur-active-content');
            }
        }
    });
});

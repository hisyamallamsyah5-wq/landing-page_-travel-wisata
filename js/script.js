document.addEventListener("DOMContentLoaded", function () {
    
    // 
    // 1. INITIALIZE ANIMATION (AOS)
    // 
    AOS.init({
        once: true, // Animasi hanya berjalan sekali ketika di-scroll
        mirror: false
    });

    // 
    // 2. DARK MODE CORE LOGIC (Toggle System)
    // 
    const themeToggleBtn = document.getElementById("themeToggle");
    const htmlElement = document.documentElement;
    const toggleIcon = themeToggleBtn.querySelector("i");

    // Muat preferensi tema tersimpan jika ada
    const savedTheme = localStorage.getItem("theme") || "light";
    htmlElement.setAttribute("data-bs-theme", savedTheme);
    updateToggleIcon(savedTheme);

    themeToggleBtn.addEventListener("click", function () {
        const currentTheme = htmlElement.getAttribute("data-bs-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        
        htmlElement.setAttribute("data-bs-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateToggleIcon(newTheme);
    });

    function updateToggleIcon(theme) {
    if (theme === "dark") {
        toggleIcon.className = "fa-solid fa-sun text-gold"; 
        // Efek feedback instan saat dark mode aktif
        themeToggleBtn.style.transform = "rotate(180deg)";
    } else {
        toggleIcon.className = "fa-solid fa-moon text-gold";
        themeToggleBtn.style.transform = "rotate(0deg)";
    }
    themeToggleBtn.style.transition = "transform 0.4s ease";
}

    // 
    // 3. BACK TO TOP BUTTON LOGIC
    // 
    const btnBackToTop = document.getElementById("btnBackToTop");

    window.addEventListener("scroll", function () {
        if (window.pageYOffset > 400) {
            btnBackToTop.classList.add("show");
        } else {
            btnBackToTop.classList.remove("show");
        }
    });

    btnBackToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // 
    // 4. CONTACT FORM VALIDATION 
    // 
    const contactForm = document.getElementById("contactForm");
    const successAlert = document.getElementById("successAlert");

    contactForm.addEventListener("submit", function (event) {
        // Mencegah reload halaman bawaan form
        event.preventDefault();
        event.stopPropagation();

        const inputName = document.getElementById("inputName");
        const inputEmail = document.getElementById("inputEmail");
        const inputMessage = document.getElementById("inputMessage");
        
        let isValid = true;

        // Validasi Nama Lengkap
        if (inputName.value.trim() === "" || inputName.value.length < 3) {
            inputName.classList.add("is-invalid");
            isValid = false;
        } else {
            inputName.classList.remove("is-invalid");
            inputName.classList.add("is-valid");
        }

        // Validasi Email menggunakan Regex standard HTML5
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(inputEmail.value.trim())) {
            inputEmail.classList.add("is-invalid");
            isValid = false;
        } else {
            inputEmail.classList.remove("is-invalid");
            inputEmail.classList.add("is-valid");
        }

        // Validasi Konten Isi Pesan
        if (inputMessage.value.trim() === "" || inputMessage.value.length < 10) {
            inputMessage.classList.add("is-invalid");
            isValid = false;
        } else {
            inputMessage.classList.remove("is-invalid");
            inputMessage.classList.add("is-valid");
        }

        // Jika semua field valid secara logika bisnis frontend
        if (isValid) {
            // Tampilkan alert box sukses
            successAlert.classList.remove("d-none");
            
            // Reset form input dan class feedback Bootstrap
            contactForm.reset();
            inputName.classList.remove("is-valid");
            inputEmail.classList.remove("is-valid");
            inputMessage.classList.remove("is-valid");

            // Otomatis scroll perlahan ke atas alert agar user melihat konfirmasi
            successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    });

    // Event Listener tambahan untuk menghapus status error ketika user mulai mengetik ulang
    const formFields = contactForm.querySelectorAll(".form-control");
    formFields.forEach(field => {
        field.addEventListener("input", function() {
            if (this.classList.contains("is-invalid")) {
                this.classList.remove("is-invalid");
            }
        });
    });
});
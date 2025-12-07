// Home Page
$(document).ready(function () {
    let slideIndex = 0;
    const slides = $(".slide");
    const totalSlides = slides.length;

    function showNextSlide() {
        // Menghapus kelas active dari semua slide
        slides.removeClass("active");

        // Menambahkan kelas active ke slide berikutnya
        slides.eq(slideIndex).addClass("active");

        // Mengatur indeks untuk slide berikutnya
        slideIndex = (slideIndex + 1) % totalSlides;
    }

    // Menampilkan slider secara otomatis
    showNextSlide(); // Memastikan satu gambar muncul pada awalnya
    setInterval(showNextSlide, 4000); // Ganti slide setiap 4 detik
});

document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('orderButton').addEventListener('click', function () {
        alert('Ayo Makan!!');
    });

    // Dropdown functionality
    const dropbtn = document.querySelector('.dropbtn');
    const dropdownContent = document.querySelector('.dropdown-content');

    dropbtn.addEventListener('click', (e) => {
        e.preventDefault();
        dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
    });

    window.addEventListener('click', (e) => {
        if (!e.target.matches('.dropbtn')) {
            if (dropdownContent.style.display === 'block') {
                dropdownContent.style.display = 'none';
            }
        }
    });
});
// Home Page

// FoodPage
$(document).ready(function () {
    $('.add-to-cart').click(function () {
        alert('Anda berhasil menambahkan ke Keranjang');
    });
});

$(document).ready(function (){
    $('.more-info').click(function(){
        alert('stay tuned for more information');
    });
});



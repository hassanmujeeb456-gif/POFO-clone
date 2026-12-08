$(document).ready(function () {
    $('.track').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,
        infinite: true,
        arrows: true,
        rows: 0,
        centerMode: true,
    });
});


$(document).ready(function () {
    $('.swipe').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,
        infinite: true,
        arrows: true,
        rows: 0

    });
});


$(document).ready(function () {
    $('.track-1').slick({
        infinite: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: false,
        dots: true,
        rows: 0, // Prevents multi-row wrapping bugs
        responsive: [
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });
});



$(document).ready(function () {
    $('.style-slider').slick({
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 4,
        autoplay: true,
        autoplaySpeed: 2500,
        dots: true,
        rows: 0, // Prevents multi-row wrapping bugs
        responsive: [
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });
});



$(document).ready(function () {
    $('.bottom-swipe').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,    // 1.5 seconds delay between slides
        speed: 1600,             // Transition animation speed
        cssEase: 'ease',
        infinite: true,
        arrows: false,
        dots: false,
        rows: 0,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 4
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });
});




window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    const logo = document.querySelector('.pofo-nav-img'); // Added the dot '.' here
    
    // If scrolled more than 50 pixels, add the 'scrolled' class
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        logo.src = 'public/images/footer-logo.png';      // Black text logo for solid background
    } else {
        navbar.classList.remove('scrolled');
        logo.src = 'public/images/nav-logo.png';  // White text logo for transparent top
    }
});
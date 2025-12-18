

// Back To Top
jQuery(document).ready(function ($) {
var btn = $('#back_to_top');

    $(window).scroll(function() {
        if ($(window).scrollTop() > 300) {
            btn.addClass('show');
        } else {
            btn.removeClass('show');
        }
    });

    btn.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({scrollTop:0}, '300');
    });
});


// Auto Update Copyright Year
document.getElementById('currentYear').textContent = new Date().getFullYear();
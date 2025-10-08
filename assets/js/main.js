// Waypoints
$(document).ready(function() {

    $('.wp1').waypoint(function() { $('.wp1').addClass('animated fadeInLeft'); }, { offset: '75%' });
    $('.wp2').waypoint(function() { $('.wp2').addClass('animated fadeInUp');   }, { offset: '75%' });
    $('.wp3').waypoint(function() { $('.wp3').addClass('animated fadeInDown'); }, { offset: '55%' });
    $('.wp4').waypoint(function() { $('.wp4').addClass('animated fadeInDown'); }, { offset: '75%' });
    $('.wp5').waypoint(function() { $('.wp5').addClass('animated fadeInUp');   }, { offset: '75%' });
    $('.wp6').waypoint(function() { $('.wp6').addClass('animated fadeInDown'); }, { offset: '75%' });

});


// Text transitions
$(".rotate").textrotator({
    animation: "fade",
    separator: ",",
    speed: 2000
});


// Particles
particlesJS.load('particles-js', 'assets/js/particles/original.json');


// Loading
$(window).on('load', function () {
    $('#preloader').fadeOut('slow', function () { $(this).remove(); });
    progress()
});


// Scroll top
$(function () {
    $('a.page-scroll').bind('click', function (event) {
        var $anchor = $(this);
        $('html, body').stop().animate({ scrollTop: $($anchor.attr('href')).offset().top }, 1500, 'easeInOutExpo');
        event.preventDefault();
    });
});


// Skills
var carousel = $('.carousel');
var seats = $('.carousel-seat');
var next = function (el) { if (el.next().length > 0) { return el.next(); } else { return seats.first(); } };
var progress = function (e) {
    var el = $('.is-ref').removeClass('is-ref');
    var new_seat = next(el);
    new_seat.addClass('is-ref').css('order', 1);
    for (var i = 2, ref = seats.length; i <= ref; i++) { new_seat = next(new_seat).css('order', i); }
    carousel.removeClass('is-set');
    return setTimeout((function () { return carousel.addClass('is-set'); }), 50);
};
window.setInterval(function () { progress(); }, 3000);
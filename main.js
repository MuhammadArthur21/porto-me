document.addEventListener('DOMContentLoaded', function() {
    // Vanta.js background
    VANTA.NET({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x2c3e50,
        backgroundColor: 0x0a192f, // Updated background color
        points: 10.00,
        maxDistance: 25.00,
        spacing: 15.00
    });

    // General script from script.js
    console.log('Portfolio website loaded');
});
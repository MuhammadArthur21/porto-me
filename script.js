// script.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded');

    fetch('sidebar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('sidebar-container').innerHTML = data;
        });
});

function openNav() {
    document.getElementById("mySidebar").style.width = "250px";
    document.getElementById("main-content").style.marginLeft = "250px";
}

function closeNav() {
    document.getElementById("mySidebar").style.width = "0";
    document.getElementById("main-content").style.marginLeft= "0";
}
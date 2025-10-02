document.addEventListener('DOMContentLoaded', function() {
    // Initialize the map
    var map = L.map('map-container').setView([-7.7956, 110.3695], 13); // Centered on Yogyakarta

    // --- Base Layers ---
    var osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });

    var satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    });

    var terrain = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
    });

    osm.addTo(map);

    // --- Layer Control ---
    var baseMaps = {
        "OpenStreetMap": osm,
        "Satellite": satellite,
        "Terrain": terrain
    };

    L.control.layers(baseMaps).addTo(map);

    // --- Search Control ---
    const search = new GeoSearch.GeoSearchControl({
        provider: new GeoSearch.OpenStreetMapProvider(),
        style: 'bar',
        showMarker: true,
        marker: {
            icon: new L.Icon.Default(),
            draggable: false,
        },
        autoClose: true,
        keepResult: true
    });
    map.addControl(search);

    // --- Fullscreen Control ---
    map.addControl(new L.Control.Fullscreen());

    // --- Scale Control ---
    L.control.scale().addTo(map);

    // --- Mouse Position Control ---
    L.control.mousePosition().addTo(map);

    // --- Measure Control ---
    var measureControl = new L.Control.Measure({
        primaryLengthUnit: 'meters',
        secondaryLengthUnit: 'kilometers',
        primaryAreaUnit: 'sqmeters',
        secondaryAreaUnit: 'hectares'
    });
    measureControl.addTo(map);
    var routingControl = L.Routing.control({
        waypoints: [
            L.latLng(-7.7165, 110.3406),
            L.latLng(-7.7956, 110.3695)
        ],
        routeWhileDragging: true
    }).addTo(map);

    map.on('click', function(e) {
        var container = routingControl.getContainer();
        var startBtn = container.querySelector('.leaflet-routing-geocoder-start');
        var endBtn = container.querySelector('.leaflet-routing-geocoder-end');
        if (startBtn.style.display !== 'none') {
            routingControl.spliceWaypoints(0, 1, e.latlng);
        } else if (endBtn.style.display !== 'none') {
            routingControl.spliceWaypoints(routingControl.getWaypoints().length - 1, 1, e.latlng);
        } else {
            routingControl.spliceWaypoints(routingControl.getWaypoints().length, 0, e.latlng);
        }
    });

    // --- Geolocation ---
    document.getElementById('locate-btn').addEventListener('click', function() {
        map.locate({setView: true, maxZoom: 16});
    });

    map.on('locationfound', function(e) {
        var radius = e.accuracy / 2;
        L.marker(e.latlng).addTo(map)
            .bindPopup("You are within " + radius + " meters from this point").openPopup();
        L.circle(e.latlng, radius).addTo(map);
    });

    map.on('locationerror', function(e) {
        alert(e.message);
    });

    // --- Initial Marker ---
    L.marker([-7.7165, 110.3406]).addTo(map)
        .bindPopup('<b>Sleman, Daerah Istimewa Yogyakarta</b><br>Lokasi saya.')
        .openPopup();
});
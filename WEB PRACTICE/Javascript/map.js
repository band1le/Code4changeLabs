// map.js - Leaflet map functionality for About page

class InteractiveMap {
    constructor(mapId, coordinates, popupContent) {
        this.mapId = mapId;
        this.coordinates = coordinates;
        this.popupContent = popupContent;
        this.map = null;
        this.init();
    }

    init() {
        if (!document.getElementById(this.mapId)) return;

        // Initialize map
        this.map = L.map(this.mapId).setView(this.coordinates, 15);

        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(this.map);

        // Add marker
        const marker = L.marker(this.coordinates).addTo(this.map);
        
        // Add popup
        if (this.popupContent) {
            marker.bindPopup(this.popupContent).openPopup();
        }

        // Add click event to marker
        marker.on('click', () => {
            this.openDirections();
        });

        // Fit map to marker bounds
        this.map.fitBounds([this.coordinates]);
    }

    openDirections() {
        const [lat, lng] = this.coordinates;
        const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
        window.open(directionsUrl, '_blank');
    }
}

// Initialize map on About page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('map')) {
        const mapContent = `
            <strong>Code4ChangeLab</strong><br>
            Rosebank College Durban<br>
            221 Anton Lembete Street<br>
            Durban Central, 4001<br>
            <em>Click for directions</em>
        `;
        
        new InteractiveMap(
            'map', 
            [-29.8587, 31.0218], // Durban coordinates
            mapContent
        );
    }
});
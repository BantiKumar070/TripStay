const DEFAULT_COORDINATES = [77.2090, 28.6139];

const centerCoordinates =
    coordinates?.length ? coordinates : DEFAULT_COORDINATES;


const map = new maplibregl.Map({
    container: "map",
    style: `https://maps.geoapify.com/v1/styles/osm-bright/style.json?apiKey=${mapApiKey}`,
    center:  centerCoordinates ,
    zoom: 12,
});

const popup = new maplibregl.Popup({ offset:30 })
    .setHTML("<p>Exact Location will be provided after booking!</p>");

if (coordinates?.length) {
    new maplibregl.Marker({color: 'red'})
        .setLngLat(coordinates)
        .setPopup(popup)
        .addTo(map);
};

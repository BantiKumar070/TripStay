window.onload = () => {

    // User is Logged In OUR Not
    if (!window.isLoggedIn) {
        return;
    }

    if (window.location.pathname !== "/listings") {
        return;
    }

    const locationModal = document.getElementById("locationModal");

    // console.log(locationModal);

    if (!locationModal) {
        console.log("Modal not found");
        return;
    }

    const modal = new bootstrap.Modal(locationModal);

    modal.show();

    document.getElementById("allowLocation")
        .addEventListener("click", (e) => {

            // to remove froce
           e.target.blur();

            // For instantly hide Model
            modal.hide();

            navigator.geolocation.getCurrentPosition(

                (position) => {

                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;

                    console.log(lat);
                    console.log(lon);

                    fetch(`/api/location?lat=${lat}&lon=${lon}`)
                    .then((res)=> res.text())
                    .then((data)=> {
                        console.log(data);
                    })

                    .catch((err)=> {
                        console.log(err);
                    });

                    
                },

                (error) => {
                    console.log(error);
                }

            );

        });

};
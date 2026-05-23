let slides = document.querySelectorAll(".slide");

        let actual = 0;

        function cambiarSlide(direccion) {

            slides[actual].classList.remove("activo");

            actual = actual + direccion;

            if (actual >= slides.length) {
                actual = 0;
            }

            if (actual < 0) {
                actual = slides.length - 1;
            }

            slides[actual].classList.add("activo");
        }

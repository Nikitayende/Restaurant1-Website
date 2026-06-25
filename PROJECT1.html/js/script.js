document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    if(form){
        form.addEventListener("submit", function(e){

            const name =
            document.getElementById("fullname").value.trim();

            const phone =
            document.getElementById("phone").value.trim();

            if(name.length < 3){
                alert("Enter valid name");
                e.preventDefault();
                return;
            }

            if(phone.length < 10){
                alert("Enter valid phone number");
                e.preventDefault();
                return;
            }

            let count =
            localStorage.getItem("bookingCount") || 0;

            count++;

            localStorage.setItem(
                "bookingCount",
                count
            );

            alert(
            `Reservation Submitted Successfully!
            Total Reservations: ${count}`
            );
        });
    }

});

const darkBtn =
document.getElementById("darkModeBtn");

if(darkBtn){

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

    });

}

const searchBox =
document.getElementById("searchBox");

if(searchBox){

    searchBox.addEventListener("keyup", () => {

        let value =
        searchBox.value.toLowerCase();

        let rows =
        document.querySelectorAll("tbody tr");

        rows.forEach(row => {

            let text =
            row.innerText.toLowerCase();

            row.style.display =
            text.includes(value)
            ? ""
            : "none";

        });

    });

}

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

if(topBtn){

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}

const bookingCounter =
document.getElementById("bookingCounter");

if(bookingCounter){

    let total =
    localStorage.getItem("bookingCount") || 0;

    bookingCounter.innerHTML =
    `<strong>Total Reservations:</strong> ${total}`;

}

const images =
document.querySelectorAll(".gallery-img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightboxImg");

const closeBtn =
document.getElementById("closeBtn");

images.forEach(img => {

    img.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = img.src;

    });

});

if(closeBtn){

    closeBtn.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

}

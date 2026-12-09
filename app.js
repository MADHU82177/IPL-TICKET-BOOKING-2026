function showToast(message) {
    let toast = document.getElementById("toast");

    toast.innerHTML = message;
    toast.style.display = "block";
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.backgroundColor = "green";
    toast.style.color = "white";
    toast.style.padding = "15px";
    toast.style.zIndex = "1000";

    setTimeout(function () {
        toast.style.display = "none";
    }, 3000);
}

function scrollToBooking() {
    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

    showToast("Opening ticket booking form!");
}

function toast(mesej) {
    let elemenToast = document.querySelector(".toast");

    if (!elemenToast) {
        elemenToast = document.createElement("div");
        elemenToast.className = "toast";
        document.body.appendChild(elemenToast);
    }

    elemenToast.textContent = mesej;
    elemenToast.classList.add("on");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        elemenToast.classList.remove("on");
    }, 2500);
}

function alertDialog(tajuk, mesej, bilaYa) {
    const dialog = document.getElementById("dialog");

    if (!dialog) return;

    dialog.querySelector("h3").textContent = tajuk;
    dialog.querySelector("p").textContent = mesej;

    const butangYa = dialog.querySelector(".ya");
    const butangBatal = dialog.querySelector(".batal");

    butangYa.textContent =
        localStorage.getItem("jomexplore-language") === "en"
            ? "Yes" : "Ya";

    butangBatal.textContent =
        localStorage.getItem("jomexplore-language") === "en"
            ? "Cancel" : "Batal";

    butangYa.onclick = () => {
        dialog.close();
        if (typeof bilaYa === "function") {
            bilaYa();
        }
    };

    butangBatal.onclick = () => {
        dialog.close();
    };

    dialog.showModal();
}

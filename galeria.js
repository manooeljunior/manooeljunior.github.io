const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalVideo = document.getElementById("modal-video");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".galeria-item").forEach(item => {
    item.addEventListener("click", () => {
        modal.style.display = "flex";

        if (item.tagName === "IMG") {
            modalImg.style.display = "block";
            modalVideo.style.display = "none";
            modalImg.src = item.src;
        }

        if (item.tagName === "VIDEO") {
            modalImg.style.display = "none";
            modalVideo.style.display = "block";
            modalVideo.src = item.querySelector("source").src;
        }
    });
});

closeBtn.onclick = () => {
    modal.style.display = "none";
    modalVideo.pause();
};

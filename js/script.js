// =====================================================
// CURRICULUM VITAE - RAMA EKA YUDHA
// JAVASCRIPT FINAL
// =====================================================

// ==========================
// FOOTER TAHUN OTOMATIS
// ==========================
const copyright =
document.getElementById("copyright");
if (copyright) {
copyright.innerHTML =
    "© " +
    new Date().getFullYear() +
    " Rama Eka Yudha";
}

// ==========================
// FORM KOMENTAR
// ==========================
const commentForm =
document.getElementById("commentForm");
if (commentForm) {
commentForm.addEventListener(
    "submit",
    function (e) {
        e.preventDefault();
        const nama =
        document.getElementById("nama")
        .value
        .trim();
        const komentar =
        document.getElementById("komentarText")
        .value
        .trim();
        if (
            nama === "" ||
            komentar === ""
        ) {
            alert(
                "Nama dan komentar wajib diisi."
            );
            return;
        }

        const commentList =
        document.getElementById(
            "commentList"
        );
        const commentItem =
        document.createElement("div");
        commentItem.classList.add(
            "comment-item"
        );
        const tanggal =
        new Date().toLocaleString(
            "id-ID"
        );

        commentItem.innerHTML = `
            <h5>${nama}</h5>
            <small>${tanggal}</small>
            <p>${komentar}</p>
        `;

        commentList.prepend(
            commentItem
        );
        alert(
            "Komentar berhasil dikirim."
        );
        commentForm.reset();
    }
);
}

// ==========================
// ANIMASI HALAMAN
// ==========================
window.addEventListener(
"load",
function () {
    document.body.style.opacity =
    "0";
    setTimeout(
        function () {
            document.body.style.transition =
            "opacity 1s";
            document.body.style.opacity =
            "1";
        },
        100
    );
}
);

// ==========================
// HOVER EFFECT GALERI
// ==========================
const galleryImages =
document.querySelectorAll(
".gallery img"
);
galleryImages.forEach(
function (image) {
    image.addEventListener(
        "mouseenter",
        function () {
            image.style.transform =
            "scale(1.05)";
        }
    );

    image.addEventListener(
        "mouseleave",
        function () {
            image.style.transform =
            "scale(1)";
        }
    );
}
);

// ==========================
// CONSOLE MESSAGE
// ==========================
console.log(
"CV Rama Eka Yudha berhasil dimuat."
);

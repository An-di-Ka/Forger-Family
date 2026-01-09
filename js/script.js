const members = {
  loid: {
    name: "Loid Forger",
    role: "Ayah · Mata-mata",
    nickname: "Agen Senja",
    img: "13.webp",
    desc: "Seorang agen rahasia dengan misi menjaga perdamaian dunia. Terlihat dingin, tapi peduli keluarga.",
  },
  yor: {
    name: "Yor Forger",
    role: "Ibu · Assassin",
    nickname: "Putri Duri",
    img: "7.webp",
    desc: "Ibu lembut dengan kekuatan mematikan. Berusaha menjadi ibu yang baik.",
  },
  anya: {
    name: "Anya Forger",
    role: "Anak · Esper",
    nickname: "Esper Kecil",
    img: "17.webp",
    desc: "Anak kecil ceria yang bisa membaca pikiran orang dewasa.",
  },
};

const modal = document.getElementById("modal"),
  modalImg = document.getElementById("modal-img"),
  modalName = document.getElementById("modal-name"),
  modalRole = document.getElementById("modal-role"),
  modalNickname = document.getElementById("modal-nickname"),
  modalDesc = document.getElementById("modal-desc");

// Add content to modal --------->
// Remove scrolling ---------->
function preventScrolling(e) {
  e.preventDefault();
}

document.querySelectorAll(".anggota .card").forEach((card) => {
  card.addEventListener("click", () => {
    const data = members[card.dataset.member];

    modalImg.src = `img/${data.img}`;
    modalName.textContent = data.name;
    modalRole.textContent = data.role;
    modalNickname.textContent = data.nickname;
    modalDesc.textContent = data.desc;
    modal.classList.add("show");

    // Remove scrolling

    modal.addEventListener("wheel", preventScrolling, { passive: false });
    modal.addEventListener("touchmove", preventScrolling, { passive: false });
  });
});

// Close Modal  ----------->

document.querySelector(".close-btn").addEventListener("click", () => {
  modal.classList.remove("show");
});

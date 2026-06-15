// Chỉ số trang hiện tại
let currentIndex = 0;

// Lấy các phần tử
const leftImage = document.getElementById("leftImage");
const pageTitle = document.getElementById("pageTitle");
const pageContent = document.getElementById("pageContent");
const book = document.getElementById("book");

// Hàm hiển thị nội dung
function showBookPage(index) {

    currentIndex = index;

    const item = data[index];

    // Thêm hiệu ứng lật
    book.classList.remove("flip");

    // Ép trình duyệt cập nhật lại animation
    void book.offsetWidth;

    book.classList.add("flip");

    // Cập nhật nội dung
    leftImage.src = item.image;
    pageTitle.textContent = item.title;
    pageContent.textContent = item.content;
}

// Hiển thị trang đầu tiên
showBookPage(0);

// Nút Trang trước
document.getElementById("prevBtn").onclick = () => {

    if (currentIndex > 0) {

        showBookPage(currentIndex - 1);

    }

};

// Nút Trang sau
document.getElementById("nextBtn").onclick = () => {

    if (currentIndex < data.length - 1) {

        showBookPage(currentIndex + 1);

    }

};

// Nút Trang chủ
document.getElementById("homeBtn").onclick = () => {

    window.location.href = "index.html";

};

function setupDataControls(onArrayChange) {

    // Lấy các phần tử cần sử dụng từ HTML
    const arrayInput = document.getElementById("arrayInput");
    const applyArrayBtn = document.getElementById("applyArrayBtn");
    const generateBtn = document.getElementById("generateBtn");

    // Xử lý khi người dùng nhấn nút ÁP DỤNG
    applyArrayBtn.addEventListener("click", function() {

        // Lấy nội dung người dùng nhập
        const inputText = arrayInput.value.trim();

        // Kiểm tra dữ liệu có bị bỏ trống không
        if (inputText === "") {
            alert("Vui lòng nhập dãy số!");
            return;
        }

        // Tách chuỗi thành các phần tử và chuyển thành số
        const values = inputText.split(/[,\s]+/).map(Number);

        // Kiểm tra số lượng phần tử
        if (values.length < 2 || values.length > 20) {
            alert("Vui lòng nhập từ 2 đến 20 số!");
            return;
        }

        // Kiểm tra các giá trị có phải số nguyên từ 1 đến 999 không
        const isInvalid = values.some(function(value) {
            return !Number.isInteger(value) || value < 1 || value > 999;
        });

        if (isInvalid) {
            alert("Chỉ được nhập số nguyên từ 1 đến 999!");
            return;
        }

        // Gửi dãy số mới đến hàm cập nhật giao diện
        onArrayChange(values);
    });


    // Xử lý khi người dùng nhấn nút TẠO NGẪU NHIÊN
    generateBtn.addEventListener("click", function() {

        // Tạo một dãy gồm 10 số ngẫu nhiên từ 10 đến 999
        const randomArray = Array.from({ length: 10 }, function() {
            return Math.floor(Math.random() * 900) + 10;
        });

        // Hiển thị dãy số ngẫu nhiên trong ô nhập
        arrayInput.value = randomArray.join(", ");

        // Cập nhật các thanh trên giao diện
        onArrayChange(randomArray);
    });
}

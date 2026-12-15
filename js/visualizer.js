
function renderBars(values, state = {}) {
    const barsContainer = document.getElementById("barsContainer");

    if (values.length === 0) {
        barsContainer.innerHTML = "";
        return;
    }

    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);

    const compareIndices = state.compareIndices || [];
    const swapIndices = state.swapIndices || [];
    const sortedIndices = state.sortedIndices || [];

    // Lấy danh sách thanh đang hiển thị
    const oldBars = Array.from(barsContainer.children);

    // Tạo hoặc cập nhật từng thanh
    values.forEach(function(value, index) {
        let bar = oldBars[index];

        // Nếu chưa có thanh thì tạo mới
        if (!bar) {
            bar = document.createElement("div");
            bar.className = "bar";

            const label = document.createElement("span");
            bar.appendChild(label);

            barsContainer.appendChild(bar);
        }

        // Cập nhật chiều cao
        let height;

        if (maxValue === minValue) {
            height = 60;
        } else {
            height = 15 + ((value - minValue) / (maxValue - minValue)) * 85;
        }

        bar.style.height = height + "%";

        // Cập nhật số trên thanh
        bar.querySelector("span").textContent = value;

        // Cập nhật màu sắc
        bar.classList.remove("comparing", "swapping", "sorted");

        if (sortedIndices.includes(index)) {
            bar.classList.add("sorted");
        }

        if (compareIndices.includes(index)) {
            bar.classList.add("comparing");
        }

        if (swapIndices.includes(index)) {
            bar.classList.add("swapping");
        }
    });

    // Xóa những thanh thừa nếu mảng ngắn đi
    while (barsContainer.children.length > values.length) {
        barsContainer.removeChild(barsContainer.lastChild);
    }
}

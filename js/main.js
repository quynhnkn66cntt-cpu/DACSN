
/* =====================================
   1. DỮ LIỆU VÀ TRẠNG THÁI CHƯƠNG TRÌNH
===================================== */

// Dãy số ban đầu
let currentArray = [
    45, 12, 78, 23, 56,
    9, 34, 67, 18, 89
];

// Trạng thái chạy mô phỏng
let isRunning = false;
let isPaused = false;

// Mã nhận diện phiên chạy hiện tại
let playbackToken = 0;


/* =====================================
   2. LẤY CÁC THÀNH PHẦN HTML
===================================== */

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");

const algorithmSelect = document.getElementById("algorithmSelect");
const speedRange = document.getElementById("speedRange");

const comparisonCount = document.getElementById("comparisonCount");
const swapCount = document.getElementById("swapCount");
const elapsedTime = document.getElementById("elapsedTime");

const algorithmName = document.getElementById("algorithmName");
const complexity = document.getElementById("complexity");

const appStatus = document.getElementById("appStatus");
const statusBadge = document.getElementById("statusBadge");


/* =====================================
   3. DANH SÁCH CÁC THUẬT TOÁN
===================================== */

const algorithms = {
    bubble: bubbleSort,
    selection: selectionSort,
    insertion: insertionSort,
    quick: quickSort,
    merge: mergeSort
};

// Thông tin độ phức tạp
const algorithmInfo = {
    bubble: {
        name: "Bubble Sort",
        complexity: "Tốt nhất: O(n) | Trung bình: O(n²) | Xấu nhất: O(n²)"
    },

    selection: {
        name: "Selection Sort",
        complexity: "Tốt nhất: O(n²) | Trung bình: O(n²) | Xấu nhất: O(n²)"
    },

    insertion: {
        name: "Insertion Sort",
        complexity: "Tốt nhất: O(n) | Trung bình: O(n²) | Xấu nhất: O(n²)"
    },

    quick: {
        name: "Quick Sort",
        complexity: "Tốt nhất: O(n log n) | Trung bình: O(n log n) | Xấu nhất: O(n²)"
    },

    merge: {
        name: "Merge Sort",
        complexity: "Tốt nhất: O(n log n) | Trung bình: O(n log n) | Xấu nhất: O(n log n)"
    }
};


/* =====================================
   4. CÁC HÀM HỖ TRỢ
===================================== */

// Cập nhật trạng thái trên giao diện
function updateStatus(message, badge) {

    appStatus.textContent = message;
    statusBadge.textContent = badge;
}

// Đặt lại các thông số thống kê
function resetStatistics() {

    comparisonCount.textContent = "0";
    swapCount.textContent = "0";
    elapsedTime.textContent = "0 ms";
}

// Dừng phiên mô phỏng hiện tại
function stopSimulation() {

    playbackToken++;

    isRunning = false;
    isPaused = false;
}

// Tạo khoảng chờ giữa các bước
function sleep(milliseconds) {

    return new Promise(function(resolve) {
        setTimeout(resolve, milliseconds);
    });
}


/* =====================================
   5. CẬP NHẬT DỮ LIỆU
===================================== */

function updateArray(newArray) {

    // Dừng mô phỏng nếu đang chạy
    stopSimulation();

    // Lưu dãy số mới
    currentArray = [...newArray];

    // Hiển thị lại các thanh
    renderBars(currentArray);

    // Đặt lại thống kê
    resetStatistics();

    updateStatus("Dữ liệu đã được cập nhật", "Sẵn sàng");
}

// Hiển thị dữ liệu ban đầu
renderBars(currentArray);

// Kết nối chức năng nhập và tạo ngẫu nhiên
setupDataControls(updateArray);


/* =====================================
   6. CẬP NHẬT THÔNG TIN THUẬT TOÁN
===================================== */

function updateAlgorithmInfo() {

    const selectedAlgorithm = algorithmSelect.value;

    const info = algorithmInfo[selectedAlgorithm];

    if (!info) {
        return;
    }

    algorithmName.textContent = info.name;

    complexity.textContent = info.complexity;
}

// Khi người dùng thay đổi thuật toán
algorithmSelect.addEventListener("change", function() {

    updateAlgorithmInfo();

    updateStatus("Đã chọn thuật toán mới", "Sẵn sàng");
});

// Hiển thị thông tin ban đầu
updateAlgorithmInfo();


/* =====================================
   7. PHÁT CÁC BƯỚC MÔ PHỎNG
===================================== */

async function playSteps(steps, token) {

    for (let i = 0; i < steps.length; i++) {

        // Kiểm tra phiên chạy còn hợp lệ không
        if (token !== playbackToken) {
            return;
        }

        // Chờ nếu người dùng đang tạm dừng
        while (isPaused) {

            if (token !== playbackToken) {
                return;
            }

            await sleep(50);
        }

        const step = steps[i];

        // Hiển thị trạng thái thanh tại bước hiện tại
        renderBars(step.array, step);

        // Cập nhật số lần so sánh
        comparisonCount.textContent = step.comparisons;

        // Cập nhật số thao tác
        swapCount.textContent = step.swaps;

        // Cập nhật mô tả
        updateStatus(step.description, "Đang mô phỏng");

        // Lấy tốc độ người dùng đã chọn
        const speed = Number(speedRange.value);

        // Tốc độ càng lớn thì thời gian chờ càng ngắn
        const delay = 1500 - speed * 14;

        await sleep(delay);
    }

    // Kiểm tra lại phiên chạy
    if (token !== playbackToken) {
        return;
    }

    isRunning = false;
    isPaused = false;

    updateStatus("Đã sắp xếp hoàn tất!", "Hoàn thành");

    renderBars(
        steps[steps.length - 1].array,
        steps[steps.length - 1]
    );
}


/* =====================================
   8. NÚT BẮT ĐẦU
===================================== */

startBtn.addEventListener("click", async function() {

    // Không cho chạy thêm phiên mới khi đang mô phỏng
    if (isRunning) {
        return;
    }

    // Lấy thuật toán được chọn
    const selectedAlgorithm = algorithmSelect.value;

    const sortingFunction = algorithms[selectedAlgorithm];

    if (!sortingFunction) {
        alert("Không tìm thấy thuật toán!");
        return;
    }

    // Dừng phiên cũ và tạo phiên mới
    stopSimulation();

    const token = playbackToken;

    isRunning = true;
    isPaused = false;

    resetStatistics();

    // Đưa giao diện về dãy ban đầu trước khi chạy
    renderBars(currentArray);

    updateStatus("Đang chuẩn bị sắp xếp...", "Đang chạy");

    // Đo thời gian thực thi thuật toán
    const startTime = performance.now();

    const result = sortingFunction([...currentArray]);

    const endTime = performance.now();

    // Tính thời gian thực thi
    const executionTime = endTime - startTime;

    // Hiển thị thời gian
    elapsedTime.textContent = executionTime.toFixed(6) + " ms";

    // Phát hoạt ảnh lần lượt
    await playSteps(result.steps, token);
});


/* =====================================
   9. NÚT TẠM DỪNG
===================================== */

pauseBtn.addEventListener("click", function() {

    if (isRunning && !isPaused) {

        isPaused = true;

        updateStatus("Mô phỏng đang tạm dừng", "Tạm dừng");
    }
});


/* =====================================
   10. NÚT TIẾP TỤC
===================================== */

resumeBtn.addEventListener("click", function() {

    if (isRunning && isPaused) {

        isPaused = false;

        updateStatus("Đang tiếp tục mô phỏng", "Đang chạy");
    }
});


/* =====================================
   11. NÚT ĐẶT LẠI
===================================== */

resetBtn.addEventListener("click", function() {

    // Dừng phiên đang chạy
    stopSimulation();

    // Hiển thị lại dãy số ban đầu của phiên
    renderBars(currentArray);

    // Đặt lại thống kê
    resetStatistics();

    updateStatus("Đã đặt lại dữ liệu", "Sẵn sàng");
});


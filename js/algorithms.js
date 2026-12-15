
function bubbleSort(inputArray) {

    // Sao chép dãy số ban đầu để không làm thay đổi dữ liệu gốc
    const array = [...inputArray];

    // Lưu lại các bước thực hiện thuật toán
    const steps = [];

    // Biến đếm số lần so sánh
    let comparisons = 0;

    // Biến đếm số lần đổi chỗ
    let swaps = 0;

    // Lưu vị trí các phần tử đã được sắp xếp
    const sortedIndices = [];

    const n = array.length;

    // Vòng lặp bên ngoài: thực hiện từng lượt sắp xếp
    for (let i = 0; i < n - 1; i++) {

        // Kiểm tra trong lượt này có xảy ra đổi chỗ không
        let swappedInPass = false;

        // Vòng lặp bên trong: so sánh các phần tử cạnh nhau
        for (let j = 0; j < n - i - 1; j++) {

            // Tăng số lần so sánh
            comparisons++;

            // Lưu trạng thái so sánh
            steps.push({
                array: [...array],
                compareIndices: [j, j + 1],
                swapIndices: [],
                sortedIndices: [...sortedIndices],
                comparisons: comparisons,
                swaps: swaps,
                description: "So sánh hai phần tử cạnh nhau"
            });

            // Nếu phần tử trước lớn hơn phần tử sau
            if (array[j] > array[j + 1]) {

                // Lưu giá trị trước khi đổi chỗ
                const leftValue = array[j];
                const rightValue = array[j + 1];

                // Thực hiện đổi chỗ hai phần tử
                [array[j], array[j + 1]] =
                [array[j + 1], array[j]];

                // Tăng số lần đổi chỗ
                swaps++;

                // Đánh dấu lượt này đã có đổi chỗ
                swappedInPass = true;

                // Lưu trạng thái sau khi đổi chỗ
                steps.push({
                    array: [...array],
                    compareIndices: [],
                    swapIndices: [j, j + 1],
                    sortedIndices: [...sortedIndices],
                    comparisons: comparisons,
                    swaps: swaps,
                    description: `Đổi chỗ ${leftValue} và ${rightValue}`
                });
            }
        }

        // Phần tử lớn nhất của lượt này đã ở đúng vị trí
        sortedIndices.push(n - i - 1);

        // Kiểm tra nếu không có lần đổi chỗ nào
        if (!swappedInPass) {

            // Các phần tử còn lại cũng đã được sắp xếp
            for (let k = 0; k < n; k++) {
                if (!sortedIndices.includes(k)) {
                    sortedIndices.push(k);
                }
            }

            break;
        }
    }

    // Đánh dấu tất cả phần tử đã được sắp xếp
    for (let k = 0; k < n; k++) {
        if (!sortedIndices.includes(k)) {
            sortedIndices.push(k);
        }
    }

    // Lưu trạng thái hoàn thành
    steps.push({
        array: [...array],
        compareIndices: [],
        swapIndices: [],
        sortedIndices: [...sortedIndices],
        comparisons: comparisons,
        swaps: swaps,
        description: "Đã hoàn thành sắp xếp"
    });

    // Trả về kết quả của thuật toán
    return {
        steps: steps,
        sortedArray: array,
        comparisons: comparisons,
        swaps: swaps
    };
}

function selectionSort(inputArray) {

    // Sao chép dãy số ban đầu
    const array = [...inputArray];

    // Lưu các trạng thái thực hiện thuật toán
    const steps = [];

    // Biến đếm số lần so sánh
    let comparisons = 0;

    // Biến đếm số lần đổi chỗ
    let swaps = 0;

    // Lưu vị trí các phần tử đã được sắp xếp
    const sortedIndices = [];

    const n = array.length;

    // Duyệt qua từng vị trí cần tìm phần tử nhỏ nhất
    for (let i = 0; i < n - 1; i++) {

        // Giả sử phần tử đầu tiên là nhỏ nhất
        let minIndex = i;

        // Duyệt phần dãy chưa được sắp xếp
        for (let j = i + 1; j < n; j++) {

            // Tăng số lần so sánh
            comparisons++;

            // Lưu trạng thái so sánh
            steps.push({
                array: [...array],
                compareIndices: [minIndex, j],
                swapIndices: [],
                sortedIndices: [...sortedIndices],
                comparisons: comparisons,
                swaps: swaps,
                description: "So sánh để tìm phần tử nhỏ nhất"
            });

            // Nếu tìm thấy phần tử nhỏ hơn
            if (array[j] < array[minIndex]) {

                // Cập nhật vị trí nhỏ nhất
                minIndex = j;
            }
        }

        // Nếu phần tử nhỏ nhất không nằm ở vị trí hiện tại
        if (minIndex !== i) {

            // Lưu hai giá trị trước khi đổi chỗ
            const leftValue = array[i];
            const rightValue = array[minIndex];

            // Đổi chỗ hai phần tử
            [array[i], array[minIndex]] =
            [array[minIndex], array[i]];

            // Tăng số lần đổi chỗ
            swaps++;

            // Lưu trạng thái sau khi đổi chỗ
            steps.push({
                array: [...array],
                compareIndices: [],
                swapIndices: [i, minIndex],
                sortedIndices: [...sortedIndices],
                comparisons: comparisons,
                swaps: swaps,
                description: `Đổi chỗ ${leftValue} và ${rightValue}`
            });
        }

        // Đánh dấu phần tử đã đúng vị trí
        sortedIndices.push(i);

        // Lưu trạng thái sau khi hoàn thành một lượt
        steps.push({
            array: [...array],
            compareIndices: [],
            swapIndices: [],
            sortedIndices: [...sortedIndices],
            comparisons: comparisons,
            swaps: swaps,
            description: "Đã tìm được phần tử nhỏ nhất"
        });
    }

    // Đánh dấu phần tử cuối cùng đã được sắp xếp
    sortedIndices.push(n - 1);

    // Lưu trạng thái hoàn thành
    steps.push({
        array: [...array],
        compareIndices: [],
        swapIndices: [],
        sortedIndices: [...sortedIndices],
        comparisons: comparisons,
        swaps: swaps,
        description: "Đã hoàn thành sắp xếp"
    });

    // Trả về kết quả
    return {
        steps: steps,
        sortedArray: array,
        comparisons: comparisons,
        swaps: swaps
    };
}

function insertionSort(inputArray) {

    // Sao chép dãy số ban đầu
    const array = [...inputArray];

    // Lưu các bước thực hiện thuật toán
    const steps = [];

    // Biến đếm số lần so sánh
    let comparisons = 0;

    // Biến đếm số lần đổi chỗ
    let swaps = 0;

    // Lưu vị trí các phần tử đã được sắp xếp
    const sortedIndices = [0];

    const n = array.length;

    // Bắt đầu từ phần tử thứ hai
    for (let i = 1; i < n; i++) {

        // Vị trí đang xét để chèn
        let j = i;

        // So sánh phần tử đang xét với phần tử bên trái
        while (j > 0) {

            // Tăng số lần so sánh
            comparisons++;

            // Lưu trạng thái so sánh
            steps.push({
                array: [...array],
                compareIndices: [j - 1, j],
                swapIndices: [],
                sortedIndices: [...sortedIndices],
                comparisons: comparisons,
                swaps: swaps,
                description: "So sánh hai phần tử để tìm vị trí chèn"
            });

            // Nếu phần tử bên trái lớn hơn phần tử bên phải
            if (array[j - 1] > array[j]) {

                // Lưu giá trị trước khi đổi chỗ
                const leftValue = array[j - 1];
                const rightValue = array[j];

                // Đổi chỗ hai phần tử cạnh nhau
                [array[j - 1], array[j]] =
                [array[j], array[j - 1]];

                // Tăng số lần đổi chỗ
                swaps++;

                // Lưu trạng thái sau khi đổi chỗ
                steps.push({
                    array: [...array],
                    compareIndices: [],
                    swapIndices: [j - 1, j],
                    sortedIndices: [...sortedIndices],
                    comparisons: comparisons,
                    swaps: swaps,
                    description: `Đổi chỗ ${leftValue} và ${rightValue}`
                });

                // Tiếp tục kiểm tra phần tử ở bên trái
                j--;

            } else {

                // Nếu đã đúng vị trí thì dừng
                break;
            }
        }

        // Đánh dấu phần đầu dãy đã được sắp xếp
        sortedIndices.length = 0;

        for (let k = 0; k <= i; k++) {
            sortedIndices.push(k);
        }

        // Lưu trạng thái sau mỗi lượt chèn
        steps.push({
            array: [...array],
            compareIndices: [],
            swapIndices: [],
            sortedIndices: [...sortedIndices],
            comparisons: comparisons,
            swaps: swaps,
            description: "Hoàn thành một lượt chèn"
        });
    }

    // Lưu trạng thái hoàn thành
    steps.push({
        array: [...array],
        compareIndices: [],
        swapIndices: [],
        sortedIndices: [...sortedIndices],
        comparisons: comparisons,
        swaps: swaps,
        description: "Đã hoàn thành sắp xếp"
    });

    // Trả về kết quả
    return {
        steps: steps,
        sortedArray: array,
        comparisons: comparisons,
        swaps: swaps
    };
}

function quickSort(inputArray) {

    // Sao chép dữ liệu ban đầu
    const array = [...inputArray];

    // Lưu các trạng thái mô phỏng
    const steps = [];

    let comparisons = 0;
    let swaps = 0;

    // Các vị trí pivot đã được đặt đúng chỗ
    const sortedIndices = [];

    // Hàm phân hoạch dãy
    function partition(low, high) {

        // Chọn phần tử cuối làm pivot
        const pivot = array[high];

        let i = low - 1;

        // Duyệt các phần tử từ low đến high - 1
        for (let j = low; j < high; j++) {

            comparisons++;

            // Lưu trạng thái so sánh với pivot
            steps.push({
                array: [...array],
                compareIndices: [j, high],
                swapIndices: [],
                sortedIndices: [...sortedIndices],
                comparisons: comparisons,
                swaps: swaps,
                description: `So sánh ${array[j]} với pivot ${pivot}`
            });

            // Nếu phần tử nhỏ hơn hoặc bằng pivot
            if (array[j] <= pivot) {

                i++;

                // Chỉ đổi chỗ khi hai vị trí khác nhau
                if (i !== j) {

                    const temp = array[i];
                    array[i] = array[j];
                    array[j] = temp;

                    swaps++;

                    steps.push({
                        array: [...array],
                        compareIndices: [],
                        swapIndices: [i, j],
                        sortedIndices: [...sortedIndices],
                        comparisons: comparisons,
                        swaps: swaps,
                        description: "Đưa phần tử nhỏ hơn pivot về bên trái"
                    });
                }
            }
        }

        // Đưa pivot về vị trí chính xác
        const pivotIndex = i + 1;

        if (pivotIndex !== high) {

            const temp = array[pivotIndex];
            array[pivotIndex] = array[high];
            array[high] = temp;

            swaps++;

            steps.push({
                array: [...array],
                compareIndices: [],
                swapIndices: [pivotIndex, high],
                sortedIndices: [...sortedIndices],
                comparisons: comparisons,
                swaps: swaps,
                description: "Đưa pivot về vị trí chính xác"
            });
        }

        // Đánh dấu pivot đã được sắp xếp
        sortedIndices.push(pivotIndex);

        steps.push({
            array: [...array],
            compareIndices: [],
            swapIndices: [],
            sortedIndices: [...sortedIndices],
            comparisons: comparisons,
            swaps: swaps,
            description: "Đã xác định vị trí pivot"
        });

        return pivotIndex;
    }

    // Hàm đệ quy thực hiện Quick Sort
    function sort(low, high) {

        if (low < high) {

            const pivotIndex = partition(low, high);

            // Sắp xếp phần bên trái pivot
            sort(low, pivotIndex - 1);

            // Sắp xếp phần bên phải pivot
            sort(pivotIndex + 1, high);
        }
    }

    // Bắt đầu sắp xếp
    sort(0, array.length - 1);

    // Đánh dấu tất cả phần tử đã hoàn thành
    sortedIndices.length = 0;

    for (let i = 0; i < array.length; i++) {
        sortedIndices.push(i);
    }

    // Lưu trạng thái cuối cùng
    steps.push({
        array: [...array],
        compareIndices: [],
        swapIndices: [],
        sortedIndices: [...sortedIndices],
        comparisons: comparisons,
        swaps: swaps,
        description: "Đã hoàn thành Quick Sort"
    });

    return {
        steps: steps,
        sortedArray: array,
        comparisons: comparisons,
        swaps: swaps
    };
}

function mergeSort(inputArray) {

    // Sao chép dãy số ban đầu
    const array = [...inputArray];

    // Lưu các bước mô phỏng
    const steps = [];

    // Đếm số lần so sánh
    let comparisons = 0;

    // Đếm số lần di chuyển phần tử
    let moves = 0;

    // Hàm trộn hai phần đã được sắp xếp
    function merge(left, middle, right) {

        // Tạo hai mảng tạm
        const leftArray = array.slice(left, middle + 1);
        const rightArray = array.slice(middle + 1, right + 1);

        let i = 0;
        let j = 0;
        let k = left;

        // So sánh và trộn hai mảng
        while (i < leftArray.length && j < rightArray.length) {

            comparisons++;

            // Lưu trạng thái so sánh
            steps.push({
                array: [...array],
                compareIndices: [left + i, middle + 1 + j],
                swapIndices: [],
                sortedIndices: [],
                comparisons: comparisons,
                swaps: moves,
                description: "So sánh hai phần tử để trộn"
            });

            // Chọn phần tử nhỏ hơn
            if (leftArray[i] <= rightArray[j]) {

                array[k] = leftArray[i];
                i++;

            } else {

                array[k] = rightArray[j];
                j++;
            }

            moves++;

            // Lưu trạng thái sau khi di chuyển
            steps.push({
                array: [...array],
                compareIndices: [],
                swapIndices: [k],
                sortedIndices: [],
                comparisons: comparisons,
                swaps: moves,
                description: "Di chuyển phần tử vào vị trí phù hợp"
            });

            k++;
        }

        // Đưa các phần tử còn lại của mảng trái vào
        while (i < leftArray.length) {

            array[k] = leftArray[i];
            i++;

            moves++;

            steps.push({
                array: [...array],
                compareIndices: [],
                swapIndices: [k],
                sortedIndices: [],
                comparisons: comparisons,
                swaps: moves,
                description: "Di chuyển phần tử còn lại của nửa trái"
            });

            k++;
        }

        // Đưa các phần tử còn lại của mảng phải vào
        while (j < rightArray.length) {

            array[k] = rightArray[j];
            j++;

            moves++;

            steps.push({
                array: [...array],
                compareIndices: [],
                swapIndices: [k],
                sortedIndices: [],
                comparisons: comparisons,
                swaps: moves,
                description: "Di chuyển phần tử còn lại của nửa phải"
            });

            k++;
        }
    }

    // Hàm chia dãy bằng đệ quy
    function sort(left, right) {

        if (left < right) {

            // Tìm vị trí giữa
            const middle = Math.floor((left + right) / 2);

            // Sắp xếp nửa bên trái
            sort(left, middle);

            // Sắp xếp nửa bên phải
            sort(middle + 1, right);

            // Trộn hai nửa đã sắp xếp
            merge(left, middle, right);
        }
    }

    // Bắt đầu thực hiện Merge Sort
    sort(0, array.length - 1);

    // Đánh dấu toàn bộ phần tử đã được sắp xếp
    const sortedIndices = array.map(function(value, index) {
        return index;
    });

    // Lưu trạng thái hoàn thành
    steps.push({
        array: [...array],
        compareIndices: [],
        swapIndices: [],
        sortedIndices: [...sortedIndices],
        comparisons: comparisons,
        swaps: moves,
        description: "Đã hoàn thành Merge Sort"
    });

    return {
        steps: steps,
        sortedArray: array,
        comparisons: comparisons,
        swaps: moves
    };
}

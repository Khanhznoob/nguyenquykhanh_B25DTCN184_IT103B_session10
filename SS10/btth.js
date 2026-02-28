let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
    { id: 3, name: "Le Van C", goals: 0, position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];


function showList() {
    if (squad.length === 0) {
        alert("Đội bóng chưa có cầu thủ nào!");
        return;
    }
    let result = "=> DANH SÁCH:\n";
    squad.forEach(player => {
        result += `Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn\n`;
    });
    alert(result);
}

function addPlayer() {
    const name = prompt("Nhập tên cầu thủ:");
    if (!name) return alert("Tên không được để trống!");

    const goals = parseInt(prompt("Nhập số bàn thắng:"));
    if (isNaN(goals) || goals < 0) return alert("Số bàn thắng không hợp lệ!");

    const position = prompt("Nhập vị trí (FW / MF / DF / GK):")?.toUpperCase();
    if (!["FW", "MF", "DF", "GK"].includes(position)) return alert("Vị trí không hợp lệ!");

    const newPlayer = {
        id: squad.length > 0 ? Math.max(...squad.map(p => p.id)) + 1 : 1,
        name,
        goals,
        position,
    };

    squad.push(newPlayer);
    alert(`=> Đã thêm cầu thủ:\nMã ${newPlayer.id} - ${newPlayer.name} (${newPlayer.position}): ${newPlayer.goals} bàn`);
}

function findPlayer() {
    const id = parseInt(prompt("Nhập ID cầu thủ cần tìm:"));
    const player = squad.find(p => p.id === id);

    if (!player) {
        alert(`=> Không tìm thấy cầu thủ có ID ${id}!`);
        return;
    }

    alert(
        `=> THÔNG TIN CẦU THỦ:\n` +
        `ID      : ${player.id}\n` +
        `Tên     : ${player.name}\n` +
        `Vị trí  : ${player.position}\n` +
        `Bàn thắng: ${player.goals} bàn`
    );
}

function updateGoals() {
    const id = parseInt(prompt("Nhập ID cầu thủ vừa ghi bàn:"));
    const player = squad.find(p => p.id === id);

    if (!player) {
        alert(`=> Không tìm thấy cầu thủ có ID ${id}!`);
        return;
    }

    player.goals += 1;
    alert(`=> Đã cập nhật: ${player.name} hiện có ${player.goals} bàn thắng.`);
}

function removePlayer() {
    const id = parseInt(prompt("Nhập ID cầu thủ cần xóa (chuyển nhượng):"));
    const index = squad.findIndex(p => p.id === id);

    if (index === -1) {
        alert(`=> Không tìm thấy cầu thủ có ID ${id}!`);
        return;
    }

    const removed = squad[index];
    squad.splice(index, 1);
    alert(`=> Đã chuyển nhượng: ${removed.name} (${removed.position}) khỏi đội!`);
}

function showMenu() {
    return prompt(
        "=== QUẢN LÝ ĐỘI BÓNG (OBJECT) ===\n" +
        "1. Xem danh sách\n" +
        "2. Thêm cầu thủ\n" +
        "3. Tìm kiếm (theo ID)\n" +
        "4. Cập nhật bàn thắng\n" +
        "5. Xóa cầu thủ (Chuyển nhượng)\n" +
        "0. Thoát\n" +
        "\nBạn chọn:"
    );
}

function main() {
    let choice;
    do {
        choice = showMenu();

        switch (choice) {
            case "1": showList();
                break;
            case "2": addPlayer();
                break;
            case "3": findPlayer();
                break;
            case "4": updateGoals();
                break;
            case "5": removePlayer();
                break;
            case "0": alert("Tạm biệt! Hẹn gặp lại.");
                break;
            default: alert("Lựa chọn không hợp lệ! Vui lòng nhập từ 0 đến 5.");
        }
    } while (choice !== "0");
}

main();
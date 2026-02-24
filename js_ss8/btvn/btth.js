const squad = [
    ["Nguyen Van A", 10, "FW"],

    ["Tran Van B", 5, "MF"],

    ["Le Van C", 2, "DF"],

    ["Pham Van D", 12, "FW"],

    ["Hoang Van E", 0, "GK"],

    ["Dang Van F", 7, "MF"]
];
let choi = +prompt(`chon chức năng :
    --- QUẢN LÝ ĐỘI BÓNG ---

1. Xem danh sách

2. Tìm kiếm (Find)

3. Lọc vị trí (Filter)

4. Tổng bàn thắng (Reduce)

5. Kiểm tra hiệu suất (Some/Every)

0. Thoát`) ;
switch (choi) {
    case 1:
        let duy ;
        let listSquad = squad.map(row => {
            duy = row[1] ;
            return [ row[0] , `(${row[2]})` , `: ...${duy}`];
        });
        listSquad.forEach(element => {
            console.log(element.join(""));
            
        });
        break;
    case 2:
        let seach = prompt("nhập mã cầu thủ") ;
        let scan = squad.find((valune) => {
            return valune[2] === seach ;
        }) ;
        if (scan == undefined) {
            console.log("không có cầu thủ cần tìm");
            break ;
        }
        console.log(`cau thủ bạn cần tìm là :${scan}`);
        break ;
    case 3:
        let location = prompt("vị trí bạn muốn loc") ;
        let filterList = squad.filter((valune ) => {
            return valune[2] !== location ;
        });
        console.log(`danh sách sau khi lọc là ;`);
        filterList.forEach(element => {
            console.log(element[2]);
            
        });
        
        break;
    case 4:
        let sum = squad.reduce((acc , cur) => {
            return acc + cur[1] ;
        }, 0) ;
        console.log(`tong số bàn thắng hiện tại là ${sum}`);
        
        break;
    case 5:
        if (squad.some(valune => valune[1] <= 0)) {
            console.log("có cầu thủ chưa ghi bàn");
        } else {
            console.log("tất cả cầu thủ đã ghi bàn");
            
        }
        break;
    default:
        break;
}
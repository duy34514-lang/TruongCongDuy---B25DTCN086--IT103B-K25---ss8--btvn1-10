const num = [ 1,2,3,4,5,6,7] ;
// sur dung forEach
num.forEach(( number ,index, array) => {
    console.log(number ,index, araay); 
}) ;
// bài toán; loc các phần tử nhum là số chẵn lưu vào một mảng mới
let newArray = [] ;
for (let i = 0; i < num.length; i++) {
    if (num[i] % 2 == 0) {
        newArray.push(num[i]) ;
    }
    
}
console.log("danh sách phần tử chẵn" , newArray);
// sử dụng fillter
const newNumber  = num.filter((element) => {
    return element % 2 == 0 ;
}) ;
console.log(`${newNumber}`);
// bài toán biến đổi mảng number thành một mảng mới có fomat ['số thứ tự 1'...]
let convertNumber = [] ;
for ( let i = 0 ; i< num.length ; i++ ) {
    convertNumber.push(`so thứ tự ${num[i]}`) ;
};

console.log(convertNumber);

// sử dụng map để sử lý 
const  mapNummber = num.map((element) => `so thứ tự ${element}`) ;
console.log(mapNUmber);

const scores = [8,8,8,5,10] ;
const checkResult = (scores) => {
    for (let index = 0; index < array.length; index++) {
        if (scores[i] < 8) {
            return false ;
        }
        
    }
    return true ;
}

//dung evẻy để duyệt qua cả mảng trả về đúng nếu tất cả đúng
 const result = scores.every((element) => element >= 8 ) ;
 //dung some để duyệt qua nếu 1 cái đúng
scores.some((element) => element < 8 );

//reduce

 


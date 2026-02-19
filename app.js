// let age =27;
// console.log("Age:", age);

// const name = "june";
// console.log(username);

// app과 constant의 차이?
// let변수 (Variable)가능. 언제든 새 값을 넣을 수 있음.화이트보드 (썼다 지웠다 가능)
// const상수 (Constant)불가능. 한 번 넣으면 고정됨.지워지지 않는 네임펜

let a = 10;
let b = 3.14;

console

console.log(typeof a);
console.log(typeof b);

// js에서는 선언과 할당의 개념이 파이썬과 다름

// 10=="10" //true ==이 2개면 값만 비교함 파이썬과는 다른 독특한 특징
// 10==="10" //false 이게 자바스크립트 특징이 타입변환이 자동임 ===이 3개가 있어야 값과 타입을 비교하는거 
// 그래서 보통은 js에서는 ===3개를 씀

// code와 node 의 차이
// 코드 concat은 문자열을 이어붙이는 함수
let firstName = "June";
let lastName = "Kim";
let fullName = firstName + " " + lastName;
console.log(fullName);

//그래서 이 concat을 언제 왜 하는거야?   
// template literal (템플릿 리터럴) 이라는게 있음 백틱``을 사용함 파이썬의 f스트링과 같은 느낌
let message = `My name is ${fullName}. I am ${age} years old.`;
// 자바 스크립트는 이렇게 달러 표시가 f스트링임
//자바스크립트와 파이썬 계속 사용하면서 주의할 점은 타입에 대한 부분임!! 동등비교 
//자바스크립트는 타입에 대해서 엄격하지 않음 그래서 실수할 수 있음 지가 알아서 번역해서 그런거겟지 추측하고 바꿔줌
//파이썬은 타입에 대해서 엄격함 왜그러냐면 목적이 다름 자바스크립트는 웹페이지에서 동작하는 언어라서 유연성이 필요함 파이썬은 데이터 분석,백엔드 이런거라서 엄격해야함
//이걸 방지하는 방법은? ts타입스크립트라는게 있음 자바스크립트의 상위버전임 타입스크립트는 타입에 대해서 엄격함 그래서 실수를 줄일 수 있음
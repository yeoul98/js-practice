// console.log(1);
// console.log(2);
// console.log(3);
// 일때 for반복문을 이용해서  for문을 이용해서 1부터 10까지 출력하는 코드를 작성해보세요.
//초기값; 조건식; 증가식
// for (let i = 0; i <= 10; i++) {
// console.log(i);
// }

// let numbers =[10, 'two', 30];
// for (let i = 0; i < numbers.length; i++) {
// console.log(numbers[i]);
// }   


// for (let i = 1; i <= 20; i++) {
// if (i % 2 === 0) {
// console.log(i);
// }
// }


// function getAverage(scores) {
//     let sum = 0;
    
//     // 배열의 각 점수를 하나씩 더하고
//     for (let i = 0; i < scores.length; i++) {
//         sum += scores[i];
//     }
    
//     // 총합을 배열의 길이(과목 수)로 나눔
//     const average = sum / scores.length;
//     return average;
// }

// console.log(getAverage([80, 85, 92, 97])); // 결과: 88.5


// 1. DOM 요소 생성
const myInput = document.createElement('input');
const myDisplay = document.createElement('p');

// 2. 스타일
myInput.placeholder = "입력";
myInput.style.cssText = "position:fixed; top:10px; left:10px; z-index:9999; padding:10px;";
myDisplay.style.cssText = "position:fixed; top:60px; left:10px; z-index:9999; color:red; font-weight:bold; background:white;";
myDisplay.innerText = "출력창";

// 3. 화면(DOM)에 붙이기
document.body.appendChild(myInput);
document.body.appendChild(myDisplay);

// 4.  input 이벤트 등록
myInput.addEventListener('input', function(e) {
    //입력한 값(e.target.value)을 p태그의 내용으로 실시간 복사
    myDisplay.innerText = `입력 중인 내용: ${e.target.value}`;});
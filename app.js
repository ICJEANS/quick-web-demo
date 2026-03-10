const btn = document.getElementById('helloBtn');
const result = document.getElementById('result');
btn.addEventListener('click', () => {
  result.textContent = '정상 동작! 버튼 클릭 이벤트가 실행되었습니다.';
});

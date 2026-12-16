$(function(){
// 経過時間を保存
let count = 0;
let timerId = null;
let startTime = 0;

// 時間表示
function updateDisplay() {
  let hours = Math.floor(count / 3600000);
  let minutes = Math.floor((count % 3600000) / 60000);
  let seconds = Math.floor((count % 60000) / 1000);
  let milliseconds = Math.floor((count % 1000) / 10);

  $("#display").text(
    hours + " : " +
    minutes + " : " +
    seconds + " : " +
    milliseconds
  );
}

// スタート
$("#start").on("click", function() {

  if (timerId !== null) {
    return;
  }

  startTime = Date.now() - count;

  timerId = setInterval(function() {
    count = Date.now() - startTime;
    updateDisplay();
  }, 10);

  $("#start").prop("disabled", true);
  $("#stop").prop("disabled", false);

});

// ストップ
$("#stop").on("click", function() {

  clearInterval(timerId);
  timerId = null;

  $("#start").prop("disabled", false);
  $("#stop").prop("disabled", true);

});

// リセット
$("#reset").on("click", function() {

  clearInterval(timerId);
  timerId = null;

  count = 0;
  updateDisplay();

  $("#start").prop("disabled", false);
  $("#stop").prop("disabled", true);

});

// 初期表示
updateDisplay();
$("#stop").prop("disabled", true);
});

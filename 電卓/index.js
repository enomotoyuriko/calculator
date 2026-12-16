$(function(){
  let count = "";
let result = "";

// 数字ボタン
$(".number").on("click", function() {

  let value = $(this).text();

  // 計算結果が表示された後は新しい入力にする
  if (result !== "") {
    count = "";
    result = "";
  }

  // 現在入力している数字
  let currentNumber = count.split(/[+\-*\/]/).pop();

  // 小数点の入力制御
  if (value === ".") {

    if (currentNumber.includes(".")) {
      return;
    }

    if (currentNumber === "") {
      count += "0";
    }

    count += ".";

  } else {

    // 先頭の0を防止
    if (currentNumber === "0") {

      if (value === "00") {
        return;
      }

      count = count.slice(0, -1) + value;

    } else if (currentNumber === "" && value === "00") {
      return;

    } else {
      count += value;
    }
  }

  $("#display").text(count);
});


// 演算子ボタン
$(".operator").on("click", function() {

  let operator = $(this).text();

  if (count === "") {
    return;
  }

  // 演算子の連続入力を防止
  if (/[+\-*\/]$/.test(count)) {
    count = count.slice(0, -1);
  }

  count += operator;

  result = "";

  $("#display").text(count);
});


// ACボタン
$("#clear").on("click", function() {

  count = "";
  result = "";

  $("#display").text("0");
});


// イコールボタン
$("#equal").on("click", function() {

  // 空欄や演算子で終わる式は計算しない
  if (count === "" || /[+\-*\/.]$/.test(count)) {
    return;
  }

  // 数字と演算子以外を除外
  if (!/^[0-9+\-*\/.]+$/.test(count)) {
    return;
  }

  try {

    let answer = Function(
      '"use strict"; return (' + count + ')'
    )();

    if (!Number.isFinite(answer)) {
      result = "Error";
    } else {
      result = String(Number(answer.toPrecision(12)));
    }

    count = result;

    $("#display").text(result);

  } catch (error) {

    count = "";
    result = "Error";

    $("#display").text(result);
  }
});
})
;
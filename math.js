// Thu vien tinh toan co ban
function cong(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') return 0;
  return parseInt(a) + parseInt(b);
}

function tru(a, b) {
  // Main: kiem tra gia tri duong
  return Math.abs(a - b);
}

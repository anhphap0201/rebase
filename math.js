// Thu vien tinh toan nang cao v2
function cong(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') return 0;
  return parseInt(a) + parseInt(b);
}

function tru(a, b) {
  console.log("Thuc hien phep tru");
  return Math.abs(a - b);
}

function chia(a, b) {
  return a / b;
}

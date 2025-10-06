"use strict";

function validateAge(birthString) {
  const born = new Date(birthString);
  const now = new Date();
  let birth14 = new Date(born.getTime());
  birth14.setFullYear(birth14.getFullYear() + 14);

  return now > birth14;
}

const birth = "2022-01-01";
console.log(validateAge(birth));

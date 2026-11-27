// Name: [RALPH DAINUEL SADIARIN] | Section: [IV-BSIT-B]
// Activity: N2 - Modular Calculator | Date: [11/26/26]

function formatResult(operation, numbers, result) {
  return `${numbers.join(` ${operation} `)} = ${result}`;
}
module.exports = formatResult;

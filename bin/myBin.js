#!/usr/bin/env node
var operations = require('../index.js');

var operator = process.argv[2];
var a = parseFloat(process.argv[3]);
var b = parseFloat(process.argv[4]);

if (!operator || isNaN(a) || isNaN(b)) {
    throw new Error('Usage: bee_add <add|subtract> <number1> <number2>');
}

var result;
var operationText;

switch (operator) {
  case 'add':
    result = operations.add(a, b);
    operationText = '相加';
    break;
  case 'subtract':
    result = operations.subtract(a, b);
    operationText = '相减';
    break;
  default:
    throw new Error('Unknown operator. Use "add" or "subtract".');
}

console.log(a + '、' + b + operationText + '的结果是:');
console.log(result);

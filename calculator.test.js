const Calculator = require('./calculator');

describe('calculator', () => {
  let calculator;
  beforeEach(() => {
    calculator = new Calculator();
  });

  it('should return 0 for an empty string', () => {
    expect(calculator.add('')).toBe(0);
  });

  it('should return the number itself for a single number string', () => {
    expect(calculator.add('1')).toBe(1);
    expect(calculator.add('2')).toBe(2);
  });

  it('should return the sum of two numbers', () => {
    expect(calculator.add('1,2')).toBe(3);
    expect(calculator.add('10,10')).toBe(20);
  });

  it('should return the sum of multiple numbers', () => {
    expect(calculator.add('1,2,3')).toBe(6);
    expect(calculator.add('1,2,3,4,5')).toBe(15);
  });

  it('should handle new lines', () => {
    expect(calculator.add('1,\n2,3')).toBe(6);
    expect(calculator.add('10,20,\n30')).toBe(60);
  });

  it('should work with delimiters', () => {
    expect(calculator.add('//;\n1;2;3')).toBe(6);
  });

  it('should throw an exception for a single negative number', () => {
    expect(() => calculator.add('1,-2, 3')).toThrow('negative numbers not allowed -2');
  });

  it('should show all negative numbers in the exception message', () => {
    expect(() => calculator.add('1,,-2, -3')).toThrow('negative numbers not allowed -2,-3');
  });
});

class Calculator {
  escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  add(numbers) {
    if (numbers === '') return 0;
    let numbersToParse = numbers;
    let delimiter;
    // Separate numbers from delimiter
    if (numbers.startsWith('//')) {
      const parts = numbers.split('\n', 2);
      const delimiterChars = parts[0].substring(2);
      numbersToParse = parts[1];
      delimiter = new RegExp(this.escapeRegExp(delimiterChars));
    } else {
      // default
      delimiter = /[,\\n]/;
    }
    // main logic
    const numStrings = numbersToParse.split(delimiter);
    const negativeNumbers = [];
    const numericNumbers = [];
    for (const numStr of numStrings) {
      const num = parseInt(numStr, 10);
      if (num < 0) negativeNumbers.push(num);
      numericNumbers.push(num);
    }
    if (negativeNumbers.length > 0) {
      throw new Error(`negative numbers not allowed ${negativeNumbers.join(',')}`);
    }

    const sum = numericNumbers.reduce((acc, next) => acc + next, 0);
    return sum;
  }
}

module.exports = Calculator;

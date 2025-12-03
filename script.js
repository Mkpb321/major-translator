// Get input element and output element
var inputElement = document.getElementById("inputString");
var outputElement = document.getElementById("outputString");

// Add click event listener to the translate button
var translateButton = document.getElementById("translateButton");
translateButton.addEventListener("click", translateString);

// Function to translate the input string
function translateString() {
    var input = inputElement.value;
    var translatedString = translateStringGPT(input);
    outputElement.textContent = translatedString;
}

function translateStringGPT(input) {
  // Translation table
  const translationTable = {
    0: ['S'],
    1: ['T', 'D'],
    2: ['N'],
    3: ['M'],
    4: ['R'],
    5: ['L'],
    6: ['CH', 'SCH'],
    7: ['K', 'CK', 'G', 'C', 'Q'],
    8: ['F', 'V', 'W'],
    9: ['P', 'B'],
  };

  // Recursive helper function to generate all combinations
  function generateCombinations(digits, index = 0, current = '', combinations = []) {
    if (index === digits.length) {
      combinations.push(current);
      return;
    }

    const translations = translationTable[digits[index]];
    for (const translation of translations) {
      generateCombinations(digits, index + 1, current + translation, combinations);
    }
  }

  // Convert input string to an array of digits
  const digits = input.split('');

  // Generate all combinations
  const combinations = [];
  generateCombinations(digits, 0, '', combinations);

  // Return the combinations as a string
  return combinations.join(' ');
}

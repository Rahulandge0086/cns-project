function check(arr: string[], a: string[]): string {
  let exp = 0;
  while (arr.includes(a[exp])) {
    exp++;
  }
  return a[exp];
}

// Finds index in the matrix and returns [row, col]
function findPOS(mat: string[][], key: string): [number, number] {
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      if (mat[i][j] === key) {
        return [i, j];
      }
    }
  }
  return [-1, -1];
}

//export default function playfairCipher(key: string, plainText: string): string {
//   const a:string[] = [ 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z' ];
  
//   const originalText = plainText;

//   key = key.toUpperCase();
//   plainText = plainText.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");

//   // Build 5x5 grid
//   const temp: string = key;
//   let exp = 0;
//   const mat: string[][] = Array.from({ length: 5 }, () => Array(5).fill(""));

//   for (let i = 0; i < 5; i++) {
//     for (let j = 0; j < 5; j++) {
//       if (key.length > 0) {
//         mat[i][j] = key[0];
//         key = key.slice(1);
//       } else {
//         while (temp.includes(a[exp])) {
//           exp++;
//         }
//         mat[i][j] = a[exp];
//         if (a[exp] === "I") exp++; // skip J after I
//         exp++;
//       }
//     }
//   }

//   const spacePositions: number[] = [];
//   for (let i = 0; i < originalText.length; i++) {
//     if (originalText[i] === " ") spacePositions.push(i);
//   }

//   //console.log("Grid:");
//   //mat.forEach(row => console.log(row.join(" ")));

//   // Convert plainText into array
//   const diagram: string[] = plainText.split("");

//   // Add fillers
//   for (let i = 0; i < diagram.length; i += 2) {
//     if (i !== diagram.length - 1 && diagram[i] === diagram[i + 1]) {
//       diagram.splice(i + 1, 0, check(diagram, a));
//     }
//     if (i === diagram.length - 1 && diagram.length % 2 !== 0) {
//       diagram.splice(i + 1, 0, check(diagram, a));
//     }
//   }

//   //console.log("\nFilled PlainText:");
//   //console.log(diagram.join(" "));

//   // Create pairs
//   const pairs: [string, string][] = [];
//   for (let i = 0; i < diagram.length; i += 2) {
//     pairs.push([diagram[i], diagram[i + 1]]);
//   }

//   //console.log("\nPairs:");
//   //console.log(pairs.map(p => p.join("")).join(" "));

//   // Encrypt pairs
//   const ans: [string, string][] = [];
//   for (const [c1, c2] of pairs) {
//     const [r1, c1pos] = findPOS(mat, c1);
//     const [r2, c2pos] = findPOS(mat, c2);

//     let x: string, y: string;
//     if (r1 === r2) { // same row
//       x = mat[r1][(c1pos + 1) % 5];
//       y = mat[r2][(c2pos + 1) % 5];
//     } else if (c1pos === c2pos) { // same col
//       x = mat[(r1 + 1) % 5][c1pos];
//       y = mat[(r2 + 1) % 5][c2pos];
//     } else { // rectangle
//       x = mat[r1][c2pos];
//       y = mat[r2][c1pos];
//     }

//     ans.push([x, y]);
//   }

//   const encryptedText = ans.flat();

//   for (const pos of spacePositions) {
//     encryptedText.splice(pos, 0, " ");
//   }

//   //console.log("\nEncrypted Text:");
//   //console.log(ans.map(p => p.join("")).join(" "));

//   return encryptedText.join("");
// }

export default function playfairCipher(key: string, plainText: string): string {
  const a:string[] = [ 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z' ];

  const originalText = plainText;

  key = key.toUpperCase();
  plainText = plainText.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");

  // Build 5x5 grid
  const temp: string = key;
  let exp = 0;
  const mat: string[][] = Array.from({ length: 5 }, () => Array(5).fill(""));

  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      if (key.length > 0) {
        mat[i][j] = key[0];
        key = key.slice(1);
      } else {
        while (temp.includes(a[exp])) {
          exp++;
        }
        mat[i][j] = a[exp];
        if (a[exp] === "I") exp++; // skip J after I
        exp++;
      }
    }
  }

  // Spliting originalText into words to encrypt each word separately
  const words = originalText.split(" ");

  // Function to encrypt a single word
  function encryptWord(word: string): string {

    const cleanWord = word.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
    const diagram: string[] = cleanWord.split("");

    // Adding fillers
    for (let i = 0; i < diagram.length; i += 2) {
      if (i !== diagram.length - 1 && diagram[i] === diagram[i + 1]) {
        diagram.splice(i + 1, 0, check(diagram, a));
      }
      if (i === diagram.length - 1 && diagram.length % 2 !== 0) {
        diagram.splice(i + 1, 0, check(diagram, a));
      }
    }

    // Creating pairs
    const pairs: [string, string][] = [];
    for (let i = 0; i < diagram.length; i += 2) {
      pairs.push([diagram[i], diagram[i + 1]]);
    }

    // Encrypting pairs
    const ans: [string, string][] = [];
    for (const [c1, c2] of pairs) {
      const [r1, c1pos] = findPOS(mat, c1);
      const [r2, c2pos] = findPOS(mat, c2);

      let x: string, y: string;
      if (r1 === r2) { 
        x = mat[r1][(c1pos + 1) % 5];
        y = mat[r2][(c2pos + 1) % 5];
      } else if (c1pos === c2pos) { 
        x = mat[(r1 + 1) % 5][c1pos];
        y = mat[(r2 + 1) % 5][c2pos];
      } else {
        x = mat[r1][c2pos];
        y = mat[r2][c1pos];
      }

      ans.push([x, y]);
    }

    return ans.flat().join("");
  }

  // Encrypting each word individually
  const encryptedWords = words.map(encryptWord);

  // Joining words back with spaces
  return encryptedWords.join(" ");
}

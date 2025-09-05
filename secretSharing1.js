const input = `
{
  "keys": {
    "n": 10,
    "k": 7
  },
  "1": { "base": "6",  "value": "13444211440455345511" },
  "2": { "base": "15", "value": "aed7015a346d635" },
  "3": { "base": "15", "value": "6aeeb69631c227c" },
  "4": { "base": "16", "value": "e1b5e05623d881f" },
  "5": { "base": "8",  "value": "316034514573652620673" },
  "6": { "base": "3",  "value": "2122212201122002221120200210011020220200" },
  "7": { "base": "3",  "value": "20120221122211000100210021102001201112121" },
  "8": { "base": "6",  "value": "20220554335330240002224253" },
  "9": { "base": "12", "value": "45153788322a1255483" },
  "10":{ "base": "7",  "value": "1101613130313526312514143" }
}
`;

const data = JSON.parse(input);
const n = data.keys.n;
const k = data.keys.k;

// Step 1: Convert shares into (x, y) pairs with BigInt
let shares = [];
for (let key in data) {
  if (key === "keys") continue;
  let x = BigInt(key);
  let base = parseInt(data[key].base);
  let y = BigInt(parseInt(data[key].value, base)); // convert from given base
  shares.push([x, y]);
}

// Step 2: Lagrange Interpolation at x = 0 (with BigInt)
function lagrangeInterpolation(points, k) {
  let secret = 0n;
  for (let i = 0; i < k; i++) {
    let [xi, yi] = points[i];
    let li = 1n;
    for (let j = 0; j < k; j++) {
      if (i !== j) {
        let [xj, _] = points[j];
        li = li * (0n - xj) / (xi - xj);
      }
    }
    secret += yi * li;
  }
  return secret;
}

// Step 3: Recover secret
const subset = shares.slice(0, k); // first k shares
const secret = lagrangeInterpolation(subset, k);

// Step 4: Print secret (root form if possible)
function isPerfectSquare(n) {
  if (n < 0n) return false;
  let sqrt = BigInt(Math.floor(Math.sqrt(Number(n))));
  return sqrt * sqrt === n ? sqrt : false;
}

console.log("Recovered Secret:", secret.toString());
let sq = isPerfectSquare(secret);
if (sq) {
  console.log(`Recovered Secret (root form): √${(sq * sq).toString()}`);
  console.log(`Simplified Secret: ${sq.toString()}`);
}

// Step 5: Detect correct and wrong shares
let correctShares = new Set();
for (let i = 0; i < k; i++) {
  correctShares.add(subset[i][0].toString());
}

console.log("Correct shares:", Array.from(correctShares));

shares.forEach(s => {
  if (!correctShares.has(s[0].toString())) {
    console.log(`Wrong share detected at x=${s[0].toString()} with value ${s[1].toString()}`);
  }
});

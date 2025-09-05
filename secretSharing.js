const input = `
{
  "keys": { "n": 4, "k": 3 },
  "1": { "base": "10", "value": "4" },
  "2": { "base": "2", "value": "111" },
  "3": { "base": "10", "value": "12" },
  "6": { "base": "4", "value": "213" }
}
`;

const data = JSON.parse(input);
const n = data.keys.n;
const k = data.keys.k;

let shares = [];
for (let key in data) {
  if (key === "keys") continue;
  let x = parseInt(key);
  let base = parseInt(data[key].base);
  let value = data[key].value;
  let y = parseInt(value, base);
  shares.push([x, y]);
}

// Recover secret using first k shares
function lagrangeInterpolation(points, k) {
  let secret = 0;
  for (let i = 0; i < k; i++) {
    let [xi, yi] = points[i];
    let li = 1;
    for (let j = 0; j < k; j++) {
      if (i !== j) {
        let [xj, _] = points[j];
        li *= (0 - xj) / (xi - xj);
      }
    }
    secret += yi * li;
  }
  return secret;
}

let secret = Math.round(lagrangeInterpolation(shares, k));

// Root form output
function rootFormOutput(secret) {
  let sqrt = Math.sqrt(secret);
  if (Number.isInteger(sqrt)) {
    return `√${secret} = ${sqrt}`;
  }
  return null;
}

// Verify each share
function verifyShares(secret, shares, k) {
  let wrongShares = [];
  let correctShares = [];

  for (let [x, y] of shares) {
    // Recalculate f(x) using interpolation with k-1 other points + secret
    let polyVal = 0;
    for (let i = 0; i < k; i++) {
      let [xi, yi] = shares[i];
      let li = 1;
      for (let j = 0; j < k; j++) {
        if (i !== j) {
          let [xj, _] = shares[j];
          li *= (x - xj) / (xi - xj);
        }
      }
      polyVal += yi * li;
    }

    if (Math.round(polyVal) === y) {
      correctShares.push(x);
    } else {
      wrongShares.push(x);
    }
  }
  return { correctShares, wrongShares };
}

console.log("Recovered Secret:", secret);

let rootForm = rootFormOutput(secret);
if (rootForm) {
  console.log("Recovered Secret (root form):", rootForm);
}

let { correctShares, wrongShares } = verifyShares(secret, shares, k);
console.log("Correct shares:", correctShares);
console.log("Wrong shares:", wrongShares.length > 0 ? wrongShares : "None");

# Secret Sharing - Wrong Share Detection

This project recovers the secret from given shares and detects wrong shares.

## Input Format
JSON with:
- `n`: total number of shares
- `k`: threshold
- Shares: `{ base, value }`

## Example

**Input:**
```json
{
  "keys": { "n": 4, "k": 3 },
  "1": { "base": "10", "value": "4" },
  "2": { "base": "2", "value": "111" },
  "3": { "base": "10", "value": "12" },
  "6": { "base": "4", "value": "213" }
}

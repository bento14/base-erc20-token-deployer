# base-erc20-token-deployer

Hardhat template to deploy an ERC-20 token to **Base** (Sepolia testnet or Mainnet).

## What's included
- `contracts/MyToken.sol` — simple ERC-20 (OpenZeppelin) with optional mint()
- `scripts/deploy.js` — deploy script (reads env variables)
- `hardhat.config.js` — network configs for Base Sepolia & Base Mainnet
- `.env.example` — example environment variables
- `package.json` — project dependencies & scripts

## Quickstart

1. Install Node.js (v18+) and npm.
2. Clone or extract this repo, then install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env` and fill in `PRIVATE_KEY` and optionally `RPC_URL`.

4. Compile:

```bash
npx hardhat compile
```

5. Deploy to Base Sepolia (testnet):

```bash
npx hardhat run scripts/deploy.js --network base_sepolia
# or
npm run deploy:sepolia
```

6. Deploy to Base Mainnet (only if you are ready and funded):

```bash
npm run deploy:mainnet
```

## Security notes
- **Do not** commit `.env` or your private key to a public repo.
- Use GitHub Secrets or a secure vault for CI/CD deployments.
- Test thoroughly on Sepolia before deploying to mainnet.

## Recommended repo name (English)
- `base-erc20-token-deployer` (recommended)
- `simple-base-token`
- `base-token-hardhat-template`

---
Created for you — ready to upload to GitHub.

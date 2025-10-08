const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const name = process.env.TOKEN_NAME || "MyToken";
  const symbol = process.env.TOKEN_SYMBOL || "MTK";
  const initialSupplyTokens = process.env.INITIAL_SUPPLY || "1000000";
  const decimals = 18;
  const initialSupply = hre.ethers.parseUnits(initialSupplyTokens, decimals);

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const token = await MyToken.deploy(name, symbol, initialSupply);

  await token.waitForDeployment();
  console.log("MyToken deployed to:", token.target);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

const {Web3}= require("web3");
const ABI = require("../ABI.json");
const web3 = new Web3("https://delicate-ancient-snow.ethereum-sepolia.quiknode.pro/9c44b0a239ee57a34a8a99df633e9bcc0d3db07d/")
const contractAddress = "0x86b3384b4f72511314e4B52515461e55E25eA1D7";
const contract = new web3.eth.Contract(ABI,contractAddress);

module.exports={contract}

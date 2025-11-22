// This is a conceptual example, not a direct copy from context
import { Web3 } from 'web3';


async function main(network: string, address: string): Promise<bigint> {
    const web3 = new Web3(network);
    const checkSummedAddress = web3.utils.toChecksumAddress(address);
    const balanceWei = await web3.eth.getBalance(checkSummedAddress);
    const balanceInRBTC = web3.utils.fromWei(balanceWei, 'ether'); // RBTC has 18 decimals like ETH
    console.log(balanceWei);
    console.log(balanceInRBTC);
    return balanceWei;
}

const networkMainnet = 'https://rpc.mainnet.rootstock.io/btskngEQvpbsLv83vuZDZe4eABtdab-M';
const networkTestnet = 'https://public-node.testnet.rsk.co';
const address = '0x4E5dABc28e4a0f5E5B19FCB56b28C5a1989352c1';
main(networkMainnet, address).then((): void => console.log('Done'));
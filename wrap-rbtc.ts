import LoanTokenLogicAbi from "./LoanTokenLogic.abi.json";
import WrappedBTCAbi from "./WrappedBTC.abi.json";
import Web3 from "web3";
import {NetConfig, TESTNET_CONFIG, USER_ADDRESS} from "./params.ts";


interface WrapRBTCInputData {
    network: string,
    tokenAddress: string,
    amountInWei: string,
}


async function wrapRBTC(input: WrapRBTCInputData): Promise<void> {
    const PRIVATE_KEY = process.env.PRIVATE_KEY as string;
    console.log(PRIVATE_KEY);
    const web3 = new Web3(input.network);

    const amountInWei = web3.utils.toWei("0.01", "ether");
    console.log(amountInWei);

    const wrbtc = new web3.eth.Contract(WrappedBTCAbi as any, input.tokenAddress);

    const account = web3.eth.accounts.wallet.add(PRIVATE_KEY);
    const from = account.get(account.length - 1).address;
    console.log("Depositing", amountInWei, "RBTC into WRBTC");

    const tx = wrbtc.methods.deposit();

    const receipt = await tx.send({
        from,
        value: amountInWei,     // 💰 RBTC sent to wrap
        gas: '150000',
        type: '0x0'
    });

    console.log("Receipt: ", receipt);
}


wrapRBTC({
    network: TESTNET_CONFIG.network,
    tokenAddress: TESTNET_CONFIG.contracts.tokens.WRBTC,
    amountInWei: '10000000000000000'
}).then(() => {});
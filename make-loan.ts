import LoanTokenLogicAbi from "./LoanTokenLogic.abi.json";
import PriceFeedsAbi from "./PriceFeeds.abi.json";
import Web3 from "web3";
import {NetConfig, TESTNET_CONFIG, USER_ADDRESS} from "./params.ts";
// This address must be the LoanToken *proxy* for XUSD (the one the UI calls)


interface MakeLoanInputData {
    network: string,
    userAddress: string,
    collateralTokenAddress: string,
    collateralTokenSent: number,
    initialLoanDuration: number,
    priceFeedsContractAddress: string,
    loanTokenAddress: string,
    loanITokenAddress: string,
}

interface PriceFeedResult {
    rate: bigint;
    precision: bigint;
}

async function makeLoan(input: MakeLoanInputData): Promise<void> {
    const PRIVATE_KEY = process.env.PRIVATE_KEY as string;
    console.log(PRIVATE_KEY);
    const web3 = new Web3(input.network);

    const priceFeeds = new web3.eth.Contract(PriceFeedsAbi as any, input.priceFeedsContractAddress);

    const {rate, precision} = await priceFeeds.methods
        .queryRate(input.collateralTokenAddress, input.loanTokenAddress)
        .call() as PriceFeedResult;

    console.log(rate);
    console.log(precision);
    // 155% collateralization (collateral = 1.55 * loan)
    const COLLATERAL_RATIO_BP = 15500n; // 155.00%
    const BP_DENOM = 10000n;
    const price = (rate / precision);
    console.log(price);
    const collateralValue = BigInt(input.collateralTokenSent) * price;
    const maxLoan = (collateralValue * BP_DENOM) / COLLATERAL_RATIO_BP;
    console.log('maxLoan', maxLoan);

    const account = web3.eth.accounts.wallet.add(PRIVATE_KEY);
    const from = account.get(account.length - 1).address;
    const loanLogicProxy = new web3.eth.Contract(LoanTokenLogicAbi as any, input.loanITokenAddress);

    const tx = loanLogicProxy.methods
        .borrow(
            "0x" + "0".repeat(64),
            maxLoan,
            input.initialLoanDuration,
            input.collateralTokenSent,
            input.collateralTokenAddress,
            input.userAddress,
            input.userAddress,
            "0x"
        );

    //const gas = await tx.estimateGas({
    //    from,
    //    //value: input.collateralTokenSent
    //});
    //console.log('gas', gas);


    // MUST use legacy gasPrice, NOT EIP-1559
    //const gasPrice = await web3.eth.getGasPrice();
    //console.log('gasPrice', gasPrice);

    const res = await tx
        .send({
            from,
            //value: String(input.collateralTokenSent) // since collaterizing rBTC
            gas: '300000',
            type: "0x0"
        });

    console.log(res);
}


async function callMakeLoan(input: NetConfig, userAddress: string, collateralTokenSent: number): Promise<void> {

    await makeLoan({
        network: input.network,
        userAddress,
        collateralTokenSent,
        collateralTokenAddress: input.contracts.tokens.WRBTC,
        initialLoanDuration: 3600 * 24,
        loanTokenAddress: input.contracts.tokens.XUSD,
        loanITokenAddress: input.contracts.loanLogic.iXUSD,
        priceFeedsContractAddress: input.contracts.prices,
    })
}

callMakeLoan(TESTNET_CONFIG, USER_ADDRESS, 1).then(() => {});
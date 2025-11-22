import Web3 from "web3";
import type { Contract } from "web3-eth-contract";
import loanMaintenanceAbi from "./LoanMaintenance.abi.json";
import {address, LOAN_MAINTENANCE_ADDRESS_MAINNET, networkMainnet} from "./params.ts"; // your ABI file

const web3 = new Web3(process.env.RPC_URL!); // e.g. RSK or whatever chain

// types.ts (or near your call site)
export interface LoanReturnDataV2 {
    loanId: string;
    loanToken: string;
    collateralToken: string;
    borrower: string;
    principal: string;
    collateral: string;
    interestOwedPerDay: string;
    interestDepositRemaining: string;
    startRate: string;
    startMargin: string;
    maintenanceMargin: string;
    currentMargin: string;
    maxLoanTerm: string;
    endTimestamp: string;
    maxLiquidatable: string;
    maxSeizable: string;
    creationTimestamp: string;
}




async function fetchUserLoans(network: string, userAddress: string): Promise<LoanReturnDataV2[]> {
    const web3 = new Web3(network);
    const checkSummedAddress = web3.utils.toChecksumAddress(address);
    const checkSummedContractAddress = web3.utils.toChecksumAddress(LOAN_MAINTENANCE_ADDRESS_MAINNET);

    const loanMaintenance: Contract<any> = new web3.eth.Contract(
        loanMaintenanceAbi,
        checkSummedContractAddress
    );

    const start = 0;          // start index in the set
    const count = 5;         // max number of loans to return
    const loanType = 0;       // 0 = all, 1 = margin, 2 = non-margin
    const isLender = false;     // false => user is borrower
    const unsafeOnly = false;   // false => include safe loans too

    const loans = await loanMaintenance.methods
        .getUserLoansV2(
            checkSummedAddress,
            start,
            count,
            loanType,
            isLender,
            unsafeOnly
        )
        .call() as LoanReturnDataV2[]; // no need for { from } for view, but you can pass it

    console.log(loans);

    return loans;
}

fetchUserLoans(networkMainnet, address).then(() => {});
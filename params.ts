export const networkMainnet = 'https://rpc.mainnet.rootstock.io/btskngEQvpbsLv83vuZDZe4eABtdab-M';
export const networkTestnet = 'https://rpc.testnet.rootstock.io/gNkDm7Xe3ucmRjmkwpdE7RqeoYda5U-T';
export const USER_ADDRESS = '0x8d68b7f7d0bcbae31adfddcb6594317abfeac4ac';

export const LOAN_MAINTENANCE_ADDRESS_MAINNET = '0x88ddF3f75151EaBc5f132bE0F603b9D4fc0b1025';

interface SoverynContracts {
    prices: string;
    loanLogic: {
        iDOC: string;
        iUSDT: string;
        iXUSD: string;
    };
    loanToken: {
        iRBTC: string;
    };
    tokens: {
        WRBTC: string;
        XUSD: string;
        DOC: string;
        USDT: string;
    };

}

export interface NetConfig {
    network: string;
    contracts: SoverynContracts;
}

const MAINNET_CONTRACTS: SoverynContracts = {
    prices: '0x437AC62769f386b2d238409B7f0a7596d36506e4',
    loanLogic: {
        iDOC: '0x8Cf4737DA60c5F04A3b1e3D63a4ed84a7f8fF26e',
        iUSDT: '0x8Cf4737DA60c5F04A3b1e3D63a4ed84a7f8fF26e',
        iXUSD: '0x8Cf4737DA60c5F04A3b1e3D63a4ed84a7f8fF26e',
    },
    loanToken: {
        iRBTC: '0xa9DcDC63eaBb8a2b6f39D7fF9429d88340044a7A'
    },
    tokens: {
        WRBTC: '0x542fDA317318eBF1d3DEAf76E0b632741A7e677d',
        XUSD: '0xb5999795BE0EbB5bAb23144AA5FD6A02D080299F',
        DOC: '0xe700691da7b9851f2f35f8b8182c69c53ccad9db',
        USDT: '0xEf213441a85DF4d7acBdAe0Cf78004E1e486BB96',
    },
};

const TESTNET_CONTRACTS: SoverynContracts = {
    prices: '0x7f38c422b99075f63C9c919ECD200DF8d2Cf5BD4',
    loanLogic: {
        iDOC: '0xF46F90eB03fe2807E71dEc5CcEeBa43b765231cB',
        iUSDT: '0xc724E79B9ee8f3b9a8165Ea0521a1aDe50983aBb',
        iXUSD: '0x9B71902d9692fc472a7031e1162599363EC7AEd7',
    },
    loanToken: {
        iRBTC: '0xe67Fe227e0504e8e96A34C3594795756dC26e14B'
    },
    tokens: {
        WRBTC: '0x69FE5cEC81D5eF92600c1A0dB1F11986AB3758Ab',
        XUSD: '0xa9262CC3fB54Ea55B1B0af00EfCa9416B8d59570',
        DOC: '0xCB46c0ddc60D18eFEB0E586C17Af6ea36452Dae0',
        USDT: '0x4d5A316d23EBe168D8f887b4447BF8DBfA4901cc',
    },
}

export const MAINNET_CONFIG = {
    network: networkMainnet,
    contracts: MAINNET_CONTRACTS,
}

export const TESTNET_CONFIG = {
    network: networkTestnet,
    contracts: TESTNET_CONTRACTS,
}


import { ChainId } from '@pancakeswap-libs/sdk'
import MULTICALL_ABI from './abi.json'

const MULTICALL_NETWORKS: { [chainId in ChainId]: string } = {
  [ChainId.MAINNET]: '0x1F0929D79d2e992C31dD70A637C33e4a8440d3b0', // TODO
  [ChainId.BSCTESTNET]: '0x948fE8BB54383745c87E9607dA245D91207E3bF0'
}

export { MULTICALL_ABI, MULTICALL_NETWORKS }

# Ethereum Tooling Friction Lab

A small, multi-layer Ethereum project designed to probe developer tooling friction across:
- Solidity contracts (custom errors + events)
- Foundry tests (incl. revert decoding + fuzz)
- Hardhat deploy + tests
- viem node client (reads, txs, error decoding)
- wagmi frontend (UI + wallet connect)

## Quick start
- Run `anvil` (local chain)
- `foundry/` → `forge test`
- `hardhat/` → `npm i && npx hardhat test`
- `clients/viem/` → `npm i && npm run start`
- `frontend/wagmi-dapp/` → `npm i && npm run dev`

## Findings
See `memos/dx-findings.md`.

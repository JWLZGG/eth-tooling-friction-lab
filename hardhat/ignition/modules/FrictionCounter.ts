import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("FrictionCounterModule", (m) => {
  const counter = m.contract("FrictionCounter", [0n]);
  return { counter };
});


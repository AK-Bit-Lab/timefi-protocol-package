# timefi-protocol

Protocol configuration and helpers for the TimeFi package ecosystem.

This npm package is intentionally published from the package repository:

```text
AK-Bit-Lab/timefi-protocol-package
```

The broader TimeFi ecosystem repository remains separate at:

```text
AK-Bit-Lab/TimeFi-Protocol
```

## Usage

```js
import { initializeProtocol, getProtocolVersion } from "timefi-protocol";

const protocol = initializeProtocol({ network: "mainnet" });

console.log(protocol.initialized);
console.log(getProtocolVersion());
```

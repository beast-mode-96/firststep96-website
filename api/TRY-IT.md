# Try FirstStep96 - Personal (FREE, 1 person)

One person, one 96 login for every product. This public package is the contract and client only; the protection core stays private.

**Please try it and tell us what breaks.** Honest limit first: `productionReady: false` (frontend: live, backend: none, registry snapshot 2026-12-24). Child surface has no login and no database by design. Any parent sync is sealed only and only if a parent enables it.

## 1. Live health check (no account, no key)

```sh
curl -s https://msr4096.com/api96/health
```

## 2. Run the client (Node 18+)

```sh
git clone https://github.com/beast-mode-96/firststep96-website.git
cd firststep96-website/api
node test_client.mjs
node example.mjs
```

```js
import { createClient } from "./client.mjs";
const client = createClient({ username: "your-96-username" });
console.log(client.oneLogin);
console.log(client.freshApproval({ action: "export", target: "item-reference-1" }));
console.log(await client.selfCheck());
```

## 3. Pricing

Personal FREE (1 person) - Company $499/month - Enterprise from $4,999/month. Payment is not live yet; see LICENSE.

## 4. Report what you find

Open an issue on https://github.com/beast-mode-96/firststep96-website. Include the exact file or URL, what you expected, and what happened. Never send passwords, passphrases, recovery phrases, private keys or customer data.

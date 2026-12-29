# Telegram update router

An offline adapter for a bot webhook. One JSON update goes in through stdin, a JSON response goes to stdout. Only recognized commands produce a payload. No token, network request or live message is involved.

```sh
cargo test
cargo run < update.json
```

In PowerShell use `Get-Content -Raw update.json | cargo run`. The two stock records match the fixture in the Rust catalog API. Replace the lookup with a service call when integrating a real bot.

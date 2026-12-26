# Contributing

Thank you for helping. Small, focused pull requests are easiest to review.

**Changing a formula** needs four things in the same pull request:

1. The change in both `web/` and `crates/domain`
2. New shared answers: `node web/tests/golden.js`
3. The formula, source and evidence grade in `docs/METHODS.md`
4. A link to a peer-reviewed source, or a clear note that it's our own judgement

**Adding a device brand** usually belongs in Open Wearables, where every project benefits. To support a different hub,
implement `DeviceHub` in `crates/devices`.

**Before you push**

```sh
node web/tests/engine.test.js && node web/tests/health.test.js
cargo fmt --all && cargo clippy --workspace --all-targets -- -D warnings
TEST_DATABASE_URL=postgres://... cargo test --workspace
```

Never include real health data, keys or tokens in code, tests, issues or screenshots.

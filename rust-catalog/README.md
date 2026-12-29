# Parts catalog API

Run `cargo test` and `cargo run` with a current Rust toolchain. In another terminal:

```sh
curl -i http://127.0.0.1:3080/parts/FILTER-7
curl -i http://127.0.0.1:3080/parts/SEAL-20
curl -i http://127.0.0.1:3080/parts/UNKNOWN
```

By default the service uses two in-memory records. A known part with zero stock returns 200. A missing part returns 404. The handler rejects malformed identifiers and reports a database outage with 503.

## PostgreSQL

Create an empty local test database and load `schema.sql` using psql. Set `DATABASE_URL` in the process environment to its PostgreSQL connection string before starting the API. To run the optional database test, point `TEST_DATABASE_URL` at that seeded database and run `cargo test -- --ignored`. Keep credentials outside the repository.

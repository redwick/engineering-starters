# Engineering starters

Eight independent, runnable examples for commercial and engineering software. Each directory includes setup instructions and a small check you can run locally.

| Project | Stack | Example |
| :--- | :--- | :--- |
| [Parts catalog API](./rust-catalog) | Rust / Axum | Look up a part by SKU in memory or PostgreSQL. |
| [Model client](./typescript-models) | TypeScript | Send prompts through an OpenAI-compatible provider with timeouts and response validation. |
| [Supplier import](./python-import) | Python / SQLite | Normalize stock lists and roll back invalid CSV batches. |
| [Sitemap builder](./go-sitemap) | Go | Validate and deduplicate catalog URLs before writing XML. |
| [Video review](./angular-video) | Angular | Play local video, seek and switch files without uploading. |
| [CAD measurements](./csharp-dxf) | C# / .NET | Read ASCII DXF and sum projected line lengths by layer. |
| [Stock replenishment](./java-reorder) | Java | Compute order quantities from lead time, demand and reserve. |
| [Telegram command router](./rust-telegram) | Rust | Turn JSON updates into reply payloads offline. |

## Follow an inventory workflow

1. Load `python-import/parts.csv` into SQLite. A failed row rolls back the transaction.
2. Start the Rust catalog API. Its fixture uses the same part numbers and quantities. A separate PostgreSQL schema is available for database tests.
3. Run the Telegram update router with its JSON fixture. It models the response to a stock inquiry.
4. Calculate proposed replenishment quantities with the Java tool and its demand data.

These are independent examples with local fixtures. There is no shared production database or external bot connection.

## Other examples

The TypeScript client uses an injected transport in its tests. The Angular app works with a file you select. The DXF and sitemap tools include small input files.

[More sample repositories](https://github.com/redwick#quick-start-projects) · [Portfolio](https://redwick.ru/cv/?lang=en)

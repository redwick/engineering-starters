# Sitemap builder

Use Go 1.22 or later. Run `go test ./...` and `go run . < urls.txt > sitemap.xml`. For PowerShell, use `Get-Content urls.txt | go run . | Set-Content -Encoding utf8 sitemap.xml`.

This command handles a batch of up to 10,000 canonical HTTPS URLs. It validates one host per file, rejects fragments and duplicates no entries. XML escaping is provided by the standard library. Check the exit status before publishing a generated file.

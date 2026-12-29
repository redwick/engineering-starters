// Build a small XML sitemap from canonical public URLs on stdin.
package main

import (
	"bufio"
	"encoding/xml"
	"fmt"
	"io"
	"net/url"
	"os"
	"strings"
)

type location struct {
	URL string `xml:"loc"`
}
type sitemap struct {
	XMLName xml.Name   `xml:"http://www.sitemaps.org/schemas/sitemap/0.9 urlset"`
	Pages   []location `xml:"url"`
}

func build(input io.Reader, output io.Writer) error {
	var doc sitemap
	seen := make(map[string]bool)
	host := ""
	scan := bufio.NewScanner(input)
	for line := 1; scan.Scan(); line++ {
		v := strings.TrimSpace(scan.Text())
		if v == "" {
			continue
		}
		u, err := url.Parse(v)
		if err != nil || u.Scheme != "https" || u.Hostname() == "" || u.User != nil || strings.Contains(v, "#") || (host != "" && u.Host != host) {
			return fmt.Errorf("line %d: expected an HTTPS URL on the same host without a fragment", line)
		}
		host = u.Host
		if seen[u.String()] {
			continue
		}
		if len(doc.Pages) == 10000 {
			return fmt.Errorf("split input into batches of up to 10000 URLs")
		}
		seen[u.String()] = true
		doc.Pages = append(doc.Pages, location{u.String()})
	}
	if err := scan.Err(); err != nil {
		return err
	}
	if len(doc.Pages) == 0 {
		return fmt.Errorf("no URLs")
	}
	if _, err := io.WriteString(output, xml.Header); err != nil {
		return err
	}
	enc := xml.NewEncoder(output)
	enc.Indent("", "  ")
	return enc.Encode(doc)
}
func main() {
	if err := build(os.Stdin, os.Stdout); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

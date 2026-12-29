package main

import (
	"strings"
	"testing"
)

func TestMap(t *testing.T) {
	var out strings.Builder
	path := "https://example.org/a?x=3&y=4\n"
	if err := build(strings.NewReader(path+path), &out); err != nil {
		t.Fatal(err)
	}
	if strings.Count(out.String(), "<loc>") != 1 || !strings.Contains(out.String(), "&amp;") {
		t.Fatal(out.String())
	}
}
func TestReject(t *testing.T) {
	for _, input := range []string{"", "http://example.org", "https://example.org/#intro", "https://example.org/\nhttps://example.com/"} {
		var out strings.Builder
		if build(strings.NewReader(input), &out) == nil || out.Len() != 0 {
			t.Error(input)
		}
	}
}

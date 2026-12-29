using System.Globalization;
CultureInfo.CurrentCulture = CultureInfo.InvariantCulture;

if (args is ["--test"])
{
    var lengths = Measure(File.ReadLines("sample.dxf"));
    if (lengths.Count != 1 || Math.Abs(lengths["CUT"] - 17.0) > 1e-8)
        throw new Exception("Expected two lines with a total length of 17.");
    try { Measure(["0"]); throw new Exception("Odd pair count accepted."); }
    catch (InvalidDataException) { }
    Console.WriteLine("DXF checks passed");
    return;
}
if (args.Length != 1)
{
    Console.Error.WriteLine("Usage: dotnet run -- sample.dxf");
    Environment.ExitCode = 2;
    return;
}
Console.WriteLine("Layer\tLength");
foreach (var entry in Measure(File.ReadLines(args[0])))
    Console.WriteLine($"{entry.Key}\t{entry.Value:F3}");

static SortedDictionary<string, double> Measure(IEnumerable<string> source)
{
    var totals = new SortedDictionary<string, double>(StringComparer.Ordinal);
    var values = new Dictionary<int, string>();
    bool entities = false, line = false, section = false;
    double Number(int code) => double.Parse(values[code], NumberStyles.Float);
    void Flush()
    {
        if (!line) return;
        var layer = values.GetValueOrDefault(8, "0");
        var dx = Number(11) - Number(10);
        var dy = Number(21) - Number(20);
        totals[layer] = totals.GetValueOrDefault(layer) + Math.Sqrt(dx * dx + dy * dy);
    }
    using var it = source.GetEnumerator();
    while (it.MoveNext())
    {
        var code = int.Parse(it.Current.Trim());
        if (!it.MoveNext()) throw new InvalidDataException("Group code without value.");
        var value = it.Current.Trim();
        if (code == 0)
        {
            Flush();
            values.Clear();
            if (value is "SECTION" or "ENDSEC" or "EOF") entities = false;
            section = value == "SECTION";
            line = entities && value == "LINE";
        }
        else if (section && code == 2)
        {
            entities = value == "ENTITIES";
            section = false;
        }
        else if (line) values[code] = value;
    }
    Flush();
    return totals;
}

# DXF line measurements

Run `dotnet run -- --test` and `dotnet run -- sample.dxf` using the .NET 10 SDK. The fixture contains two segments of length 5 and 12 on layer CUT.

This small reader streams group code/value pairs. It sums the XY projection of ASCII DXF LINE entities in the ENTITIES section, in drawing units. It skips blocks, arcs and polylines. It assumes valid numeric coordinates. Use a complete CAD library for general drawing interchange.

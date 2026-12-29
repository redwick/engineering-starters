import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.file.Files;
import java.nio.file.Path;

public class Reorder {
    static int units(int stock, int incoming, BigDecimal daily, int days, int reserve) {
        if (stock < 0 || incoming < 0 || daily.signum() < 0 || days < 0 || reserve < 0)
            throw new IllegalArgumentException("Negative quantity");
        return daily.multiply(BigDecimal.valueOf(days))
            .setScale(0, RoundingMode.CEILING)
            .add(BigDecimal.valueOf(reserve))
            .subtract(BigDecimal.valueOf(stock))
            .subtract(BigDecimal.valueOf(incoming))
            .max(BigDecimal.ZERO).intValueExact();
    }

    public static void main(String[] args) throws Exception {
        if (args.length == 1 && args[0].equals("--test")) {
            if (units(3, 1, new BigDecimal("2.25"), 5, 2) != 10)
                throw new AssertionError("Round up fractional demand");
            if (units(17, 0, BigDecimal.ONE, 4, 0) != 0)
                throw new AssertionError("Sufficient stock");
            System.out.println("Reorder checks passed");
            return;
        }
        if (args.length != 1) throw new IllegalArgumentException("Supply a TSV file");
        try (var rows = Files.newBufferedReader(Path.of(args[0]))) {
            if (!"sku\tstock\tincoming\tdaily\tdays\treserve".equals(rows.readLine()))
                throw new IllegalArgumentException("Unexpected header");
            System.out.println("sku\torder");
            for (String line; (line = rows.readLine()) != null;) {
                String[] r = line.split("\t", -1);
                if (r.length != 6 || r[0].isBlank()) throw new IllegalArgumentException("Invalid row");
                int qty = units(Integer.parseInt(r[1]), Integer.parseInt(r[2]), new BigDecimal(r[3]),
                    Integer.parseInt(r[4]), Integer.parseInt(r[5]));
                System.out.println(r[0] + "\t" + qty);
            }
        }
    }
}

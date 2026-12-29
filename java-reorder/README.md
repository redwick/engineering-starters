# Replenishment planner

Use JDK 17+ to run `java Reorder.java --test` and `java Reorder.java stock.tsv`.

Each tab-separated row contains a part number, available stock, incoming stock, daily demand, lead time in days and safety reserve. The command rounds demand over the lead time up to whole units and adds the reserve. It then deducts available and incoming stock, with a lower bound of zero. It prints suggestions only and never submits orders.

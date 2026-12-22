CREATE TABLE twin_gates (
 code TEXT NOT NULL PRIMARY KEY,
 host TEXT NOT NULL,
 guest TEXT,
 ht INTEGER NOT NULL,
 gt INTEGER NOT NULL DEFAULT 0,
 hs TEXT,
 gs TEXT,
 h TEXT,
 g TEXT,
 hn INTEGER NOT NULL DEFAULT 0,
 gn INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE INDEX twin_gates_expiry ON twin_gates(ht);


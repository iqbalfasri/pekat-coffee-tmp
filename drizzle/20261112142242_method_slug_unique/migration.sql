UPDATE `method`
SET `deleted_at` = (cast(unixepoch('subsecond') * 1000 as integer))
WHERE `deleted_at` is null
	AND `rowid` NOT IN (
		SELECT MIN(`rowid`) FROM `method` WHERE `deleted_at` is null GROUP BY `slug`
	);--> statement-breakpoint
CREATE UNIQUE INDEX `method_slug_alive_unique` ON `method` (`slug`) WHERE "method"."deleted_at" is null;

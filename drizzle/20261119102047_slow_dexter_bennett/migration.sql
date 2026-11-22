CREATE TABLE `bean` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`origin` text,
	`roast` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`deleted_at` integer,
	`user_id` text,
	CONSTRAINT `fk_bean_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`)
);
--> statement-breakpoint
ALTER TABLE `recipe` DROP COLUMN `bean`;--> statement-breakpoint
ALTER TABLE `recipe` DROP COLUMN `origin`;--> statement-breakpoint
ALTER TABLE `recipe` DROP COLUMN `roast`;
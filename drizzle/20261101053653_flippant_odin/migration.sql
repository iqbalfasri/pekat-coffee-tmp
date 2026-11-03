CREATE TABLE `method` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`description` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE TABLE `recipe` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`short_name` text NOT NULL,
	`description` text,
	`default_coffee_g` integer,
	`default_water_ml` integer,
	`default_temp_c` integer,
	`default_grind_c` text,
	`total_sec` integer,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`deleted_at` integer,
	`method_id` text NOT NULL,
	CONSTRAINT `fk_recipe_method_id_method_id_fk` FOREIGN KEY (`method_id`) REFERENCES `method`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `brew_step` (
	`id` text PRIMARY KEY,
	`recipe_id` text NOT NULL,
	`step_number` integer NOT NULL,
	`description` text,
	`duration_sec` integer,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_brew_step_recipe_id_recipe_id_fk` FOREIGN KEY (`recipe_id`) REFERENCES `recipe`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `brew` (
	`id` text PRIMARY KEY,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`deleted_at` integer,
	`recipe_id` text NOT NULL,
	CONSTRAINT `fk_brew_recipe_id_recipe_id_fk` FOREIGN KEY (`recipe_id`) REFERENCES `recipe`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE UNIQUE INDEX `brew_step_recipe_step_number` ON `brew_step` (`recipe_id`,`step_number`);
ALTER TABLE `brew` ADD `user_id` text REFERENCES user(id) ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE `brew` ADD `recipe_name` text NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `method` text NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `bean` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `coffee_g` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `water_ml` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `ratio` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `temp_c` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `grind_recipe` text NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `grind_actual` text NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `time_recipe_sec` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `time_actual_sec` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `brewed_at` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `rating` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `tasting` text NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `notes` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `brew` ADD `recipe_snapshot` text NOT NULL;
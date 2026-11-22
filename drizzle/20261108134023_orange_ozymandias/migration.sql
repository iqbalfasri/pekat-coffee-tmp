ALTER TABLE `method` ADD `favourite` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `recipe` ADD `favourite` integer;--> statement-breakpoint
ALTER TABLE `recipe` ADD `notes` text;--> statement-breakpoint
ALTER TABLE `recipe` ADD `steps` text;--> statement-breakpoint
DROP INDEX IF EXISTS `brew_step_recipe_step_number`;--> statement-breakpoint
DROP TABLE `brew_step`;
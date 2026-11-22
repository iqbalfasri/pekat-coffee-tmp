ALTER TABLE `method` ADD `user_id` text REFERENCES user(id);--> statement-breakpoint
ALTER TABLE `recipe` ADD `user_id` text REFERENCES user(id);
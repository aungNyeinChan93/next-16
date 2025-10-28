CREATE TYPE "public"."UserRoles" AS ENUM('user', 'admin', 'guest');--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "role" "UserRoles" DEFAULT 'guest' NOT NULL;
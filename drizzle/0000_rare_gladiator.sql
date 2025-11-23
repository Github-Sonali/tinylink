CREATE TABLE "links" (
	"id" serial PRIMARY KEY NOT NULL,
	"code" varchar(10) NOT NULL,
	"target_url" varchar(500) NOT NULL,
	"clicks" integer DEFAULT 0 NOT NULL,
	"last_clicked" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "links_code_unique" UNIQUE("code")
);

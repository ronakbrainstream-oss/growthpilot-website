import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_articles_topic" AS ENUM('ai-automation', 'growth', 'build', 'cloud-data', 'playbooks');
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_version_topic" AS ENUM('ai-automation', 'growth', 'build', 'cloud-data', 'playbooks');
  CREATE TYPE "public"."enum__articles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_cases_engine" AS ENUM('build', 'grow', 'automate', 'scale');
  CREATE TYPE "public"."enum_cases_industry" AS ENUM('real-estate', 'healthcare', 'logistics', 'finance', 'retail', 'education', 'saas');
  CREATE TYPE "public"."enum_cases_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cases_v_version_engine" AS ENUM('build', 'grow', 'automate', 'scale');
  CREATE TYPE "public"."enum__cases_v_version_industry" AS ENUM('real-estate', 'healthcare', 'logistics', 'finance', 'retail', 'education', 'saas');
  CREATE TYPE "public"."enum__cases_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "articles_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_paragraph" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "articles_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"source" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_figure" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_upload_id" integer,
  	"image_src" varchar,
  	"image_width" numeric DEFAULT 1800,
  	"image_height" numeric DEFAULT 1200,
  	"image_alt" varchar,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_note" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"featured" boolean DEFAULT false,
  	"is_dummy" boolean DEFAULT true,
  	"title" varchar,
  	"short_title" varchar,
  	"topic" "enum_articles_topic",
  	"kind" varchar,
  	"excerpt" varchar,
  	"short_answer" varchar,
  	"image_upload_id" integer,
  	"image_src" varchar,
  	"image_width" numeric DEFAULT 1800,
  	"image_height" numeric DEFAULT 1200,
  	"image_alt" varchar,
  	"caption" varchar,
  	"author_name" varchar,
  	"author_role" varchar,
  	"author_initials" varchar,
  	"author_bio" varchar,
  	"published_at" timestamp(3) with time zone,
  	"updated_on" timestamp(3) with time zone,
  	"read_minutes" numeric,
  	"solution" varchar,
  	"seo_title" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_articles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "articles_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_paragraph" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"source" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_figure" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_upload_id" integer,
  	"image_src" varchar,
  	"image_width" numeric DEFAULT 1800,
  	"image_height" numeric DEFAULT 1200,
  	"image_alt" varchar,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_note" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_version_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_is_dummy" boolean DEFAULT true,
  	"version_title" varchar,
  	"version_short_title" varchar,
  	"version_topic" "enum__articles_v_version_topic",
  	"version_kind" varchar,
  	"version_excerpt" varchar,
  	"version_short_answer" varchar,
  	"version_image_upload_id" integer,
  	"version_image_src" varchar,
  	"version_image_width" numeric DEFAULT 1800,
  	"version_image_height" numeric DEFAULT 1200,
  	"version_image_alt" varchar,
  	"version_caption" varchar,
  	"version_author_name" varchar,
  	"version_author_role" varchar,
  	"version_author_initials" varchar,
  	"version_author_bio" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_updated_on" timestamp(3) with time zone,
  	"version_read_minutes" numeric,
  	"version_solution" varchar,
  	"version_seo_title" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__articles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_articles_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cases_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "cases_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "cases_short_answer_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "cases_results_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"before" varchar,
  	"window" varchar,
  	"source" varchar
  );
  
  CREATE TABLE "cases_problem_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "cases_built_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "cases_timeline_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "cases_timeline_changes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "cases_stack_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "cases_stack_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar,
  	"text" varchar,
  	"time" varchar
  );
  
  CREATE TABLE "cases" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"featured" boolean DEFAULT false,
  	"is_dummy" boolean DEFAULT true,
  	"client" varchar,
  	"country" varchar,
  	"engine" "enum_cases_engine",
  	"industry" "enum_cases_industry",
  	"title" varchar,
  	"image_upload_id" integer,
  	"image_src" varchar,
  	"image_width" numeric DEFAULT 1800,
  	"image_height" numeric DEFAULT 1200,
  	"image_alt" varchar,
  	"headline" varchar,
  	"intro" varchar,
  	"caption" varchar,
  	"industry_label" varchar,
  	"engine_tag" varchar,
  	"engagement_tag" varchar,
  	"short_answer_question" varchar,
  	"short_answer_answer" varchar,
  	"results_did_not_move" varchar,
  	"problem_title" varchar,
  	"problem_intro" varchar,
  	"built_title" varchar,
  	"built_rule" varchar,
  	"timeline_title" varchar,
  	"quote_text" varchar,
  	"quote_author" varchar,
  	"quote_initials" varchar,
  	"quote_note" varchar,
  	"cta_title" varchar,
  	"cta_intro" varchar,
  	"seo_title" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_cases_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "cases_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_cases_v_version_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_short_answer_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_results_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"before" varchar,
  	"window" varchar,
  	"source" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_problem_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_built_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_timeline_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_timeline_changes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_stack_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_version_stack_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" varchar,
  	"text" varchar,
  	"time" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_featured" boolean DEFAULT false,
  	"version_is_dummy" boolean DEFAULT true,
  	"version_client" varchar,
  	"version_country" varchar,
  	"version_engine" "enum__cases_v_version_engine",
  	"version_industry" "enum__cases_v_version_industry",
  	"version_title" varchar,
  	"version_image_upload_id" integer,
  	"version_image_src" varchar,
  	"version_image_width" numeric DEFAULT 1800,
  	"version_image_height" numeric DEFAULT 1200,
  	"version_image_alt" varchar,
  	"version_headline" varchar,
  	"version_intro" varchar,
  	"version_caption" varchar,
  	"version_industry_label" varchar,
  	"version_engine_tag" varchar,
  	"version_engagement_tag" varchar,
  	"version_short_answer_question" varchar,
  	"version_short_answer_answer" varchar,
  	"version_results_did_not_move" varchar,
  	"version_problem_title" varchar,
  	"version_problem_intro" varchar,
  	"version_built_title" varchar,
  	"version_built_rule" varchar,
  	"version_timeline_title" varchar,
  	"version_quote_text" varchar,
  	"version_quote_author" varchar,
  	"version_quote_initials" varchar,
  	"version_quote_note" varchar,
  	"version_cta_title" varchar,
  	"version_cta_intro" varchar,
  	"version_seo_title" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__cases_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_cases_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "articles_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "cases_id" integer;
  ALTER TABLE "articles_blocks_heading" ADD CONSTRAINT "articles_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_paragraph" ADD CONSTRAINT "articles_blocks_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_table_rows" ADD CONSTRAINT "articles_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_table" ADD CONSTRAINT "articles_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_quote" ADD CONSTRAINT "articles_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_figure" ADD CONSTRAINT "articles_blocks_figure_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_figure" ADD CONSTRAINT "articles_blocks_figure_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_note" ADD CONSTRAINT "articles_blocks_note_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_steps" ADD CONSTRAINT "articles_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_faq" ADD CONSTRAINT "articles_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_texts" ADD CONSTRAINT "articles_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_heading" ADD CONSTRAINT "_articles_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_paragraph" ADD CONSTRAINT "_articles_v_blocks_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_table_rows" ADD CONSTRAINT "_articles_v_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_table" ADD CONSTRAINT "_articles_v_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_quote" ADD CONSTRAINT "_articles_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_figure" ADD CONSTRAINT "_articles_v_blocks_figure_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_figure" ADD CONSTRAINT "_articles_v_blocks_figure_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_note" ADD CONSTRAINT "_articles_v_blocks_note_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_steps" ADD CONSTRAINT "_articles_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_version_faq" ADD CONSTRAINT "_articles_v_version_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_parent_id_articles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_texts" ADD CONSTRAINT "_articles_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_metrics" ADD CONSTRAINT "cases_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_facts" ADD CONSTRAINT "cases_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_short_answer_facts" ADD CONSTRAINT "cases_short_answer_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_results_metrics" ADD CONSTRAINT "cases_results_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_problem_points" ADD CONSTRAINT "cases_problem_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_built_columns" ADD CONSTRAINT "cases_built_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_timeline_steps" ADD CONSTRAINT "cases_timeline_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_timeline_changes" ADD CONSTRAINT "cases_timeline_changes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_stack_groups" ADD CONSTRAINT "cases_stack_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_stack_team" ADD CONSTRAINT "cases_stack_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases" ADD CONSTRAINT "cases_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_texts" ADD CONSTRAINT "cases_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_metrics" ADD CONSTRAINT "_cases_v_version_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_facts" ADD CONSTRAINT "_cases_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_short_answer_facts" ADD CONSTRAINT "_cases_v_version_short_answer_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_results_metrics" ADD CONSTRAINT "_cases_v_version_results_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_problem_points" ADD CONSTRAINT "_cases_v_version_problem_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_built_columns" ADD CONSTRAINT "_cases_v_version_built_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_timeline_steps" ADD CONSTRAINT "_cases_v_version_timeline_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_timeline_changes" ADD CONSTRAINT "_cases_v_version_timeline_changes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_stack_groups" ADD CONSTRAINT "_cases_v_version_stack_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_stack_team" ADD CONSTRAINT "_cases_v_version_stack_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v" ADD CONSTRAINT "_cases_v_parent_id_cases_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v" ADD CONSTRAINT "_cases_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_texts" ADD CONSTRAINT "_cases_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "articles_blocks_heading_order_idx" ON "articles_blocks_heading" USING btree ("_order");
  CREATE INDEX "articles_blocks_heading_parent_id_idx" ON "articles_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_heading_path_idx" ON "articles_blocks_heading" USING btree ("_path");
  CREATE INDEX "articles_blocks_paragraph_order_idx" ON "articles_blocks_paragraph" USING btree ("_order");
  CREATE INDEX "articles_blocks_paragraph_parent_id_idx" ON "articles_blocks_paragraph" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_paragraph_path_idx" ON "articles_blocks_paragraph" USING btree ("_path");
  CREATE INDEX "articles_blocks_table_rows_order_idx" ON "articles_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "articles_blocks_table_rows_parent_id_idx" ON "articles_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_table_order_idx" ON "articles_blocks_table" USING btree ("_order");
  CREATE INDEX "articles_blocks_table_parent_id_idx" ON "articles_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_table_path_idx" ON "articles_blocks_table" USING btree ("_path");
  CREATE INDEX "articles_blocks_quote_order_idx" ON "articles_blocks_quote" USING btree ("_order");
  CREATE INDEX "articles_blocks_quote_parent_id_idx" ON "articles_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_quote_path_idx" ON "articles_blocks_quote" USING btree ("_path");
  CREATE INDEX "articles_blocks_figure_order_idx" ON "articles_blocks_figure" USING btree ("_order");
  CREATE INDEX "articles_blocks_figure_parent_id_idx" ON "articles_blocks_figure" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_figure_path_idx" ON "articles_blocks_figure" USING btree ("_path");
  CREATE INDEX "articles_blocks_figure_image_image_upload_idx" ON "articles_blocks_figure" USING btree ("image_upload_id");
  CREATE INDEX "articles_blocks_note_order_idx" ON "articles_blocks_note" USING btree ("_order");
  CREATE INDEX "articles_blocks_note_parent_id_idx" ON "articles_blocks_note" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_note_path_idx" ON "articles_blocks_note" USING btree ("_path");
  CREATE INDEX "articles_blocks_steps_order_idx" ON "articles_blocks_steps" USING btree ("_order");
  CREATE INDEX "articles_blocks_steps_parent_id_idx" ON "articles_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_steps_path_idx" ON "articles_blocks_steps" USING btree ("_path");
  CREATE INDEX "articles_faq_order_idx" ON "articles_faq" USING btree ("_order");
  CREATE INDEX "articles_faq_parent_id_idx" ON "articles_faq" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles" USING btree ("slug");
  CREATE INDEX "articles_image_image_upload_idx" ON "articles" USING btree ("image_upload_id");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles__status_idx" ON "articles" USING btree ("_status");
  CREATE INDEX "articles_texts_order_parent" ON "articles_texts" USING btree ("order","parent_id");
  CREATE INDEX "_articles_v_blocks_heading_order_idx" ON "_articles_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_heading_parent_id_idx" ON "_articles_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_heading_path_idx" ON "_articles_v_blocks_heading" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_paragraph_order_idx" ON "_articles_v_blocks_paragraph" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_paragraph_parent_id_idx" ON "_articles_v_blocks_paragraph" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_paragraph_path_idx" ON "_articles_v_blocks_paragraph" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_table_rows_order_idx" ON "_articles_v_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_table_rows_parent_id_idx" ON "_articles_v_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_table_order_idx" ON "_articles_v_blocks_table" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_table_parent_id_idx" ON "_articles_v_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_table_path_idx" ON "_articles_v_blocks_table" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_quote_order_idx" ON "_articles_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_quote_parent_id_idx" ON "_articles_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_quote_path_idx" ON "_articles_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_figure_order_idx" ON "_articles_v_blocks_figure" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_figure_parent_id_idx" ON "_articles_v_blocks_figure" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_figure_path_idx" ON "_articles_v_blocks_figure" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_figure_image_image_upload_idx" ON "_articles_v_blocks_figure" USING btree ("image_upload_id");
  CREATE INDEX "_articles_v_blocks_note_order_idx" ON "_articles_v_blocks_note" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_note_parent_id_idx" ON "_articles_v_blocks_note" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_note_path_idx" ON "_articles_v_blocks_note" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_steps_order_idx" ON "_articles_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_steps_parent_id_idx" ON "_articles_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_steps_path_idx" ON "_articles_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_articles_v_version_faq_order_idx" ON "_articles_v_version_faq" USING btree ("_order");
  CREATE INDEX "_articles_v_version_faq_parent_id_idx" ON "_articles_v_version_faq" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_parent_idx" ON "_articles_v" USING btree ("parent_id");
  CREATE INDEX "_articles_v_version_version_slug_idx" ON "_articles_v" USING btree ("version_slug");
  CREATE INDEX "_articles_v_version_image_version_image_upload_idx" ON "_articles_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_articles_v_version_version_updated_at_idx" ON "_articles_v" USING btree ("version_updated_at");
  CREATE INDEX "_articles_v_version_version_created_at_idx" ON "_articles_v" USING btree ("version_created_at");
  CREATE INDEX "_articles_v_version_version__status_idx" ON "_articles_v" USING btree ("version__status");
  CREATE INDEX "_articles_v_created_at_idx" ON "_articles_v" USING btree ("created_at");
  CREATE INDEX "_articles_v_updated_at_idx" ON "_articles_v" USING btree ("updated_at");
  CREATE INDEX "_articles_v_latest_idx" ON "_articles_v" USING btree ("latest");
  CREATE INDEX "_articles_v_texts_order_parent" ON "_articles_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "cases_metrics_order_idx" ON "cases_metrics" USING btree ("_order");
  CREATE INDEX "cases_metrics_parent_id_idx" ON "cases_metrics" USING btree ("_parent_id");
  CREATE INDEX "cases_facts_order_idx" ON "cases_facts" USING btree ("_order");
  CREATE INDEX "cases_facts_parent_id_idx" ON "cases_facts" USING btree ("_parent_id");
  CREATE INDEX "cases_short_answer_facts_order_idx" ON "cases_short_answer_facts" USING btree ("_order");
  CREATE INDEX "cases_short_answer_facts_parent_id_idx" ON "cases_short_answer_facts" USING btree ("_parent_id");
  CREATE INDEX "cases_results_metrics_order_idx" ON "cases_results_metrics" USING btree ("_order");
  CREATE INDEX "cases_results_metrics_parent_id_idx" ON "cases_results_metrics" USING btree ("_parent_id");
  CREATE INDEX "cases_problem_points_order_idx" ON "cases_problem_points" USING btree ("_order");
  CREATE INDEX "cases_problem_points_parent_id_idx" ON "cases_problem_points" USING btree ("_parent_id");
  CREATE INDEX "cases_built_columns_order_idx" ON "cases_built_columns" USING btree ("_order");
  CREATE INDEX "cases_built_columns_parent_id_idx" ON "cases_built_columns" USING btree ("_parent_id");
  CREATE INDEX "cases_timeline_steps_order_idx" ON "cases_timeline_steps" USING btree ("_order");
  CREATE INDEX "cases_timeline_steps_parent_id_idx" ON "cases_timeline_steps" USING btree ("_parent_id");
  CREATE INDEX "cases_timeline_changes_order_idx" ON "cases_timeline_changes" USING btree ("_order");
  CREATE INDEX "cases_timeline_changes_parent_id_idx" ON "cases_timeline_changes" USING btree ("_parent_id");
  CREATE INDEX "cases_stack_groups_order_idx" ON "cases_stack_groups" USING btree ("_order");
  CREATE INDEX "cases_stack_groups_parent_id_idx" ON "cases_stack_groups" USING btree ("_parent_id");
  CREATE INDEX "cases_stack_team_order_idx" ON "cases_stack_team" USING btree ("_order");
  CREATE INDEX "cases_stack_team_parent_id_idx" ON "cases_stack_team" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cases_slug_idx" ON "cases" USING btree ("slug");
  CREATE INDEX "cases_image_image_upload_idx" ON "cases" USING btree ("image_upload_id");
  CREATE INDEX "cases_updated_at_idx" ON "cases" USING btree ("updated_at");
  CREATE INDEX "cases_created_at_idx" ON "cases" USING btree ("created_at");
  CREATE INDEX "cases__status_idx" ON "cases" USING btree ("_status");
  CREATE INDEX "cases_texts_order_parent" ON "cases_texts" USING btree ("order","parent_id");
  CREATE INDEX "_cases_v_version_metrics_order_idx" ON "_cases_v_version_metrics" USING btree ("_order");
  CREATE INDEX "_cases_v_version_metrics_parent_id_idx" ON "_cases_v_version_metrics" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_facts_order_idx" ON "_cases_v_version_facts" USING btree ("_order");
  CREATE INDEX "_cases_v_version_facts_parent_id_idx" ON "_cases_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_short_answer_facts_order_idx" ON "_cases_v_version_short_answer_facts" USING btree ("_order");
  CREATE INDEX "_cases_v_version_short_answer_facts_parent_id_idx" ON "_cases_v_version_short_answer_facts" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_results_metrics_order_idx" ON "_cases_v_version_results_metrics" USING btree ("_order");
  CREATE INDEX "_cases_v_version_results_metrics_parent_id_idx" ON "_cases_v_version_results_metrics" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_problem_points_order_idx" ON "_cases_v_version_problem_points" USING btree ("_order");
  CREATE INDEX "_cases_v_version_problem_points_parent_id_idx" ON "_cases_v_version_problem_points" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_built_columns_order_idx" ON "_cases_v_version_built_columns" USING btree ("_order");
  CREATE INDEX "_cases_v_version_built_columns_parent_id_idx" ON "_cases_v_version_built_columns" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_timeline_steps_order_idx" ON "_cases_v_version_timeline_steps" USING btree ("_order");
  CREATE INDEX "_cases_v_version_timeline_steps_parent_id_idx" ON "_cases_v_version_timeline_steps" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_timeline_changes_order_idx" ON "_cases_v_version_timeline_changes" USING btree ("_order");
  CREATE INDEX "_cases_v_version_timeline_changes_parent_id_idx" ON "_cases_v_version_timeline_changes" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_stack_groups_order_idx" ON "_cases_v_version_stack_groups" USING btree ("_order");
  CREATE INDEX "_cases_v_version_stack_groups_parent_id_idx" ON "_cases_v_version_stack_groups" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_version_stack_team_order_idx" ON "_cases_v_version_stack_team" USING btree ("_order");
  CREATE INDEX "_cases_v_version_stack_team_parent_id_idx" ON "_cases_v_version_stack_team" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_parent_idx" ON "_cases_v" USING btree ("parent_id");
  CREATE INDEX "_cases_v_version_version_slug_idx" ON "_cases_v" USING btree ("version_slug");
  CREATE INDEX "_cases_v_version_image_version_image_upload_idx" ON "_cases_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_cases_v_version_version_updated_at_idx" ON "_cases_v" USING btree ("version_updated_at");
  CREATE INDEX "_cases_v_version_version_created_at_idx" ON "_cases_v" USING btree ("version_created_at");
  CREATE INDEX "_cases_v_version_version__status_idx" ON "_cases_v" USING btree ("version__status");
  CREATE INDEX "_cases_v_created_at_idx" ON "_cases_v" USING btree ("created_at");
  CREATE INDEX "_cases_v_updated_at_idx" ON "_cases_v" USING btree ("updated_at");
  CREATE INDEX "_cases_v_latest_idx" ON "_cases_v" USING btree ("latest");
  CREATE INDEX "_cases_v_texts_order_parent" ON "_cases_v_texts" USING btree ("order","parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_cases_id_idx" ON "payload_locked_documents_rels" USING btree ("cases_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "articles_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_paragraph" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_figure" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_note" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_paragraph" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_figure" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_note" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_version_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_metrics" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_short_answer_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_results_metrics" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_problem_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_built_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_timeline_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_timeline_changes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_stack_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_stack_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_metrics" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_short_answer_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_results_metrics" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_problem_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_built_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_timeline_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_timeline_changes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_stack_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_stack_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_texts" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "articles_blocks_heading" CASCADE;
  DROP TABLE "articles_blocks_paragraph" CASCADE;
  DROP TABLE "articles_blocks_table_rows" CASCADE;
  DROP TABLE "articles_blocks_table" CASCADE;
  DROP TABLE "articles_blocks_quote" CASCADE;
  DROP TABLE "articles_blocks_figure" CASCADE;
  DROP TABLE "articles_blocks_note" CASCADE;
  DROP TABLE "articles_blocks_steps" CASCADE;
  DROP TABLE "articles_faq" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "articles_texts" CASCADE;
  DROP TABLE "_articles_v_blocks_heading" CASCADE;
  DROP TABLE "_articles_v_blocks_paragraph" CASCADE;
  DROP TABLE "_articles_v_blocks_table_rows" CASCADE;
  DROP TABLE "_articles_v_blocks_table" CASCADE;
  DROP TABLE "_articles_v_blocks_quote" CASCADE;
  DROP TABLE "_articles_v_blocks_figure" CASCADE;
  DROP TABLE "_articles_v_blocks_note" CASCADE;
  DROP TABLE "_articles_v_blocks_steps" CASCADE;
  DROP TABLE "_articles_v_version_faq" CASCADE;
  DROP TABLE "_articles_v" CASCADE;
  DROP TABLE "_articles_v_texts" CASCADE;
  DROP TABLE "cases_metrics" CASCADE;
  DROP TABLE "cases_facts" CASCADE;
  DROP TABLE "cases_short_answer_facts" CASCADE;
  DROP TABLE "cases_results_metrics" CASCADE;
  DROP TABLE "cases_problem_points" CASCADE;
  DROP TABLE "cases_built_columns" CASCADE;
  DROP TABLE "cases_timeline_steps" CASCADE;
  DROP TABLE "cases_timeline_changes" CASCADE;
  DROP TABLE "cases_stack_groups" CASCADE;
  DROP TABLE "cases_stack_team" CASCADE;
  DROP TABLE "cases" CASCADE;
  DROP TABLE "cases_texts" CASCADE;
  DROP TABLE "_cases_v_version_metrics" CASCADE;
  DROP TABLE "_cases_v_version_facts" CASCADE;
  DROP TABLE "_cases_v_version_short_answer_facts" CASCADE;
  DROP TABLE "_cases_v_version_results_metrics" CASCADE;
  DROP TABLE "_cases_v_version_problem_points" CASCADE;
  DROP TABLE "_cases_v_version_built_columns" CASCADE;
  DROP TABLE "_cases_v_version_timeline_steps" CASCADE;
  DROP TABLE "_cases_v_version_timeline_changes" CASCADE;
  DROP TABLE "_cases_v_version_stack_groups" CASCADE;
  DROP TABLE "_cases_v_version_stack_team" CASCADE;
  DROP TABLE "_cases_v" CASCADE;
  DROP TABLE "_cases_v_texts" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_articles_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_cases_fk";
  
  DROP INDEX "payload_locked_documents_rels_articles_id_idx";
  DROP INDEX "payload_locked_documents_rels_cases_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "articles_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "cases_id";
  DROP TYPE "public"."enum_articles_topic";
  DROP TYPE "public"."enum_articles_status";
  DROP TYPE "public"."enum__articles_v_version_topic";
  DROP TYPE "public"."enum__articles_v_version_status";
  DROP TYPE "public"."enum_cases_engine";
  DROP TYPE "public"."enum_cases_industry";
  DROP TYPE "public"."enum_cases_status";
  DROP TYPE "public"."enum__cases_v_version_engine";
  DROP TYPE "public"."enum__cases_v_version_industry";
  DROP TYPE "public"."enum__cases_v_version_status";`)
}

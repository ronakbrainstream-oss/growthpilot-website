import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_quick_answer_facts_icon" AS ENUM('clock', 'blocks', 'shield');
  CREATE TYPE "public"."enum_services_deliverables_items_icon" AS ENUM('target', 'support', 'phone', 'clipboard', 'blocks', 'shield', 'code', 'chart', 'rocket', 'search');
  CREATE TYPE "public"."enum_services_process_steps_icon" AS ENUM('search', 'settings', 'rocket', 'trending');
  CREATE TYPE "public"."enum_services_process_proof_messages_from" AS ENUM('customer', 'agent');
  CREATE TYPE "public"."enum_services_related_combo_pills_icon" AS ENUM('bot', 'message', 'blocks', 'phone', 'megaphone', 'code', 'chart');
  CREATE TYPE "public"."enum_services_engine" AS ENUM('build', 'grow', 'automate', 'scale');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_version_quick_answer_facts_icon" AS ENUM('clock', 'blocks', 'shield');
  CREATE TYPE "public"."enum__services_v_version_deliverables_items_icon" AS ENUM('target', 'support', 'phone', 'clipboard', 'blocks', 'shield', 'code', 'chart', 'rocket', 'search');
  CREATE TYPE "public"."enum__services_v_version_process_steps_icon" AS ENUM('search', 'settings', 'rocket', 'trending');
  CREATE TYPE "public"."enum__services_v_version_process_proof_messages_from" AS ENUM('customer', 'agent');
  CREATE TYPE "public"."enum__services_v_version_related_combo_pills_icon" AS ENUM('bot', 'message', 'blocks', 'phone', 'megaphone', 'code', 'chart');
  CREATE TYPE "public"."enum__services_v_version_engine" AS ENUM('build', 'grow', 'automate', 'scale');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_engines_blocks_workflow_steps_actor" AS ENUM('Customer', 'Agent', 'Your team', 'System');
  CREATE TYPE "public"."enum_engines_standards_items_icon" AS ENUM('users', 'check', 'shield', 'chart', 'code', 'handover', 'target', 'gauge');
  CREATE TYPE "public"."enum_engines_key" AS ENUM('build', 'grow', 'automate', 'scale');
  CREATE TYPE "public"."enum_engines_hero_layout" AS ENUM('split', 'band', 'portrait', 'fullBleed');
  CREATE TYPE "public"."enum_engines_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__engines_v_blocks_workflow_steps_actor" AS ENUM('Customer', 'Agent', 'Your team', 'System');
  CREATE TYPE "public"."enum__engines_v_version_standards_items_icon" AS ENUM('users', 'check', 'shield', 'chart', 'code', 'handover', 'target', 'gauge');
  CREATE TYPE "public"."enum__engines_v_version_key" AS ENUM('build', 'grow', 'automate', 'scale');
  CREATE TYPE "public"."enum__engines_v_version_hero_layout" AS ENUM('split', 'band', 'portrait', 'fullBleed');
  CREATE TYPE "public"."enum__engines_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "services_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "services_quick_answer_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_services_quick_answer_facts_icon",
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "services_deliverables_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_services_deliverables_items_icon",
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "services_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"title" varchar,
  	"icon" "enum_services_process_steps_icon",
  	"sign_off" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "services_process_proof_callouts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "services_process_proof_messages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"from" "enum_services_process_proof_messages_from",
  	"text" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "services_cost_drivers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "services_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "services_related_combo_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_services_related_combo_pills_icon",
  	"label" varchar
  );
  
  CREATE TABLE "services_related_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"service_id" integer,
  	"text" varchar
  );
  
  CREATE TABLE "services_related_guides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"minutes" numeric,
  	"title" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"engine" "enum_services_engine",
  	"sort_order" numeric DEFAULT 100,
  	"trending" boolean DEFAULT false,
  	"is_dummy" boolean DEFAULT true,
  	"name" varchar,
  	"category" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"hero_image_upload_id" integer,
  	"hero_image_src" varchar,
  	"hero_image_width" numeric DEFAULT 1800,
  	"hero_image_height" numeric DEFAULT 1200,
  	"hero_image_alt" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"quick_answer_question" varchar,
  	"quick_answer_answer" varchar,
  	"deliverables_title" varchar,
  	"deliverables_intro" varchar,
  	"use_cases_title" varchar,
  	"use_cases_intro" varchar,
  	"use_cases_link_noun" varchar,
  	"stack_title" varchar,
  	"stack_intro" varchar,
  	"process_title" varchar,
  	"process_intro" varchar,
  	"process_proof_eyebrow" varchar,
  	"process_proof_title" varchar,
  	"process_proof_header_name" varchar,
  	"process_proof_header_status" varchar,
  	"results_title" varchar,
  	"results_intro" varchar,
  	"results_cta_title" varchar,
  	"results_cta_text" varchar,
  	"results_cta_label" varchar,
  	"results_cta_href" varchar,
  	"reviews_title" varchar,
  	"cost_note" varchar,
  	"faq_title" varchar,
  	"related_title" varchar,
  	"related_intro" varchar,
  	"related_combo_title" varchar,
  	"related_combo_text" varchar,
  	"seo_title" varchar,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "services_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_services_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_quick_answer_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__services_v_version_quick_answer_facts_icon",
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_deliverables_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__services_v_version_deliverables_items_icon",
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"title" varchar,
  	"icon" "enum__services_v_version_process_steps_icon",
  	"sign_off" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_process_proof_callouts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_process_proof_messages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" "enum__services_v_version_process_proof_messages_from",
  	"text" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_cost_drivers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_related_combo_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__services_v_version_related_combo_pills_icon",
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_related_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"service_id" integer,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_related_guides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"minutes" numeric,
  	"title" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_engine" "enum__services_v_version_engine",
  	"version_sort_order" numeric DEFAULT 100,
  	"version_trending" boolean DEFAULT false,
  	"version_is_dummy" boolean DEFAULT true,
  	"version_name" varchar,
  	"version_category" varchar,
  	"version_title" varchar,
  	"version_intro" varchar,
  	"version_hero_image_upload_id" integer,
  	"version_hero_image_src" varchar,
  	"version_hero_image_width" numeric DEFAULT 1800,
  	"version_hero_image_height" numeric DEFAULT 1200,
  	"version_hero_image_alt" varchar,
  	"version_secondary_cta_label" varchar,
  	"version_secondary_cta_href" varchar,
  	"version_quick_answer_question" varchar,
  	"version_quick_answer_answer" varchar,
  	"version_deliverables_title" varchar,
  	"version_deliverables_intro" varchar,
  	"version_use_cases_title" varchar,
  	"version_use_cases_intro" varchar,
  	"version_use_cases_link_noun" varchar,
  	"version_stack_title" varchar,
  	"version_stack_intro" varchar,
  	"version_process_title" varchar,
  	"version_process_intro" varchar,
  	"version_process_proof_eyebrow" varchar,
  	"version_process_proof_title" varchar,
  	"version_process_proof_header_name" varchar,
  	"version_process_proof_header_status" varchar,
  	"version_results_title" varchar,
  	"version_results_intro" varchar,
  	"version_results_cta_title" varchar,
  	"version_results_cta_text" varchar,
  	"version_results_cta_label" varchar,
  	"version_results_cta_href" varchar,
  	"version_reviews_title" varchar,
  	"version_cost_note" varchar,
  	"version_faq_title" varchar,
  	"version_related_title" varchar,
  	"version_related_intro" varchar,
  	"version_related_combo_title" varchar,
  	"version_related_combo_text" varchar,
  	"version_seo_title" varchar,
  	"version_meta_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_services_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "engines_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "engines_short_answer_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "engines_compare_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"title" varchar,
  	"text" varchar,
  	"example" varchar,
  	"choose_when" varchar,
  	"typical_build" varchar,
  	"most_asked" boolean
  );
  
  CREATE TABLE "engines_services_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"service_id" integer,
  	"first_version" varchar,
  	"most_asked" boolean,
  	"does" varchar,
  	"you_get" varchar
  );
  
  CREATE TABLE "engines_services_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "engines_blocks_workflow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"actor" "enum_engines_blocks_workflow_steps_actor",
  	"title" varchar,
  	"checkpoint" boolean,
  	"text" varchar
  );
  
  CREATE TABLE "engines_blocks_workflow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"example" varchar,
  	"before_value" varchar,
  	"before_label" varchar,
  	"after_value" varchar,
  	"after_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "engines_blocks_stack_layers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"why" varchar
  );
  
  CREATE TABLE "engines_blocks_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "engines_blocks_report_kpis" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"delta" varchar
  );
  
  CREATE TABLE "engines_blocks_report_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"leads" numeric
  );
  
  CREATE TABLE "engines_blocks_report_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "engines_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"period" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "engines_blocks_reliability_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "engines_blocks_reliability_stages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"rollback" varchar
  );
  
  CREATE TABLE "engines_blocks_reliability" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"cost_before" varchar,
  	"cost_after" varchar,
  	"cost_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "engines_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"metric" varchar,
  	"label" varchar,
  	"client" varchar,
  	"service" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "engines_standards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_engines_standards_items_icon",
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "engines_ninety_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"title" varchar,
  	"model" varchar,
  	"text" varchar,
  	"sign_off" varchar
  );
  
  CREATE TABLE "engines_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "engines" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" "enum_engines_key",
  	"is_dummy" boolean DEFAULT true,
  	"summary" varchar,
  	"label" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"hero_image_upload_id" integer,
  	"hero_image_src" varchar,
  	"hero_image_width" numeric DEFAULT 1800,
  	"hero_image_height" numeric DEFAULT 1200,
  	"hero_image_alt" varchar,
  	"hero_layout" "enum_engines_hero_layout",
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"short_answer_question" varchar,
  	"short_answer_answer" varchar,
  	"compare_title" varchar,
  	"compare_intro" varchar,
  	"services_eyebrow" varchar,
  	"services_title" varchar,
  	"standards_eyebrow" varchar,
  	"standards_title" varchar,
  	"standards_intro" varchar,
  	"faq_title" varchar,
  	"cta_title" varchar,
  	"cta_intro" varchar,
  	"seo_title" varchar,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_engines_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "engines_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_engines_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_version_short_answer_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_version_compare_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"title" varchar,
  	"text" varchar,
  	"example" varchar,
  	"choose_when" varchar,
  	"typical_build" varchar,
  	"most_asked" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_version_services_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"service_id" integer,
  	"first_version" varchar,
  	"most_asked" boolean,
  	"does" varchar,
  	"you_get" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_version_services_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_workflow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"actor" "enum__engines_v_blocks_workflow_steps_actor",
  	"title" varchar,
  	"checkpoint" boolean,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_workflow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"example" varchar,
  	"before_value" varchar,
  	"before_label" varchar,
  	"after_value" varchar,
  	"after_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_stack_layers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"why" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_report_kpis" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"delta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_report_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"leads" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_report_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"period" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_reliability_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_reliability_stages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"rollback" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_blocks_reliability" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"cost_before" varchar,
  	"cost_after" varchar,
  	"cost_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_engines_v_version_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"metric" varchar,
  	"label" varchar,
  	"client" varchar,
  	"service" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_version_standards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__engines_v_version_standards_items_icon",
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_version_ninety_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"title" varchar,
  	"model" varchar,
  	"text" varchar,
  	"sign_off" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v_version_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_engines_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_key" "enum__engines_v_version_key",
  	"version_is_dummy" boolean DEFAULT true,
  	"version_summary" varchar,
  	"version_label" varchar,
  	"version_title" varchar,
  	"version_intro" varchar,
  	"version_hero_image_upload_id" integer,
  	"version_hero_image_src" varchar,
  	"version_hero_image_width" numeric DEFAULT 1800,
  	"version_hero_image_height" numeric DEFAULT 1200,
  	"version_hero_image_alt" varchar,
  	"version_hero_layout" "enum__engines_v_version_hero_layout",
  	"version_secondary_cta_label" varchar,
  	"version_secondary_cta_href" varchar,
  	"version_short_answer_question" varchar,
  	"version_short_answer_answer" varchar,
  	"version_compare_title" varchar,
  	"version_compare_intro" varchar,
  	"version_services_eyebrow" varchar,
  	"version_services_title" varchar,
  	"version_standards_eyebrow" varchar,
  	"version_standards_title" varchar,
  	"version_standards_intro" varchar,
  	"version_faq_title" varchar,
  	"version_cta_title" varchar,
  	"version_cta_intro" varchar,
  	"version_seo_title" varchar,
  	"version_meta_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__engines_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_engines_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "engines_id" integer;
  ALTER TABLE "services_stats" ADD CONSTRAINT "services_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_quick_answer_facts" ADD CONSTRAINT "services_quick_answer_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_deliverables_items" ADD CONSTRAINT "services_deliverables_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_process_steps" ADD CONSTRAINT "services_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_process_proof_callouts" ADD CONSTRAINT "services_process_proof_callouts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_process_proof_messages" ADD CONSTRAINT "services_process_proof_messages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_cost_drivers" ADD CONSTRAINT "services_cost_drivers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faq_items" ADD CONSTRAINT "services_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_related_combo_pills" ADD CONSTRAINT "services_related_combo_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_related_services" ADD CONSTRAINT "services_related_services_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_related_services" ADD CONSTRAINT "services_related_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_related_guides" ADD CONSTRAINT "services_related_guides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_hero_image_upload_id_media_id_fk" FOREIGN KEY ("hero_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_texts" ADD CONSTRAINT "services_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_stats" ADD CONSTRAINT "_services_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_quick_answer_facts" ADD CONSTRAINT "_services_v_version_quick_answer_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_deliverables_items" ADD CONSTRAINT "_services_v_version_deliverables_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_process_steps" ADD CONSTRAINT "_services_v_version_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_process_proof_callouts" ADD CONSTRAINT "_services_v_version_process_proof_callouts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_process_proof_messages" ADD CONSTRAINT "_services_v_version_process_proof_messages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_cost_drivers" ADD CONSTRAINT "_services_v_version_cost_drivers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_faq_items" ADD CONSTRAINT "_services_v_version_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_related_combo_pills" ADD CONSTRAINT "_services_v_version_related_combo_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_related_services" ADD CONSTRAINT "_services_v_version_related_services_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_version_related_services" ADD CONSTRAINT "_services_v_version_related_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_related_guides" ADD CONSTRAINT "_services_v_version_related_guides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_hero_image_upload_id_media_id_fk" FOREIGN KEY ("version_hero_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_texts" ADD CONSTRAINT "_services_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_stats" ADD CONSTRAINT "engines_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_short_answer_facts" ADD CONSTRAINT "engines_short_answer_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_compare_options" ADD CONSTRAINT "engines_compare_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_services_groups_items" ADD CONSTRAINT "engines_services_groups_items_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "engines_services_groups_items" ADD CONSTRAINT "engines_services_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines_services_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_services_groups" ADD CONSTRAINT "engines_services_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_workflow_steps" ADD CONSTRAINT "engines_blocks_workflow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines_blocks_workflow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_workflow" ADD CONSTRAINT "engines_blocks_workflow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_stack_layers" ADD CONSTRAINT "engines_blocks_stack_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines_blocks_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_stack" ADD CONSTRAINT "engines_blocks_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_report_kpis" ADD CONSTRAINT "engines_blocks_report_kpis_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_report_channels" ADD CONSTRAINT "engines_blocks_report_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_report_notes" ADD CONSTRAINT "engines_blocks_report_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_report" ADD CONSTRAINT "engines_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_reliability_metrics" ADD CONSTRAINT "engines_blocks_reliability_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines_blocks_reliability"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_reliability_stages" ADD CONSTRAINT "engines_blocks_reliability_stages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines_blocks_reliability"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_blocks_reliability" ADD CONSTRAINT "engines_blocks_reliability_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_results" ADD CONSTRAINT "engines_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_standards_items" ADD CONSTRAINT "engines_standards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_ninety_days" ADD CONSTRAINT "engines_ninety_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines_faq_items" ADD CONSTRAINT "engines_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "engines" ADD CONSTRAINT "engines_hero_image_upload_id_media_id_fk" FOREIGN KEY ("hero_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "engines_texts" ADD CONSTRAINT "engines_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_stats" ADD CONSTRAINT "_engines_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_short_answer_facts" ADD CONSTRAINT "_engines_v_version_short_answer_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_compare_options" ADD CONSTRAINT "_engines_v_version_compare_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_services_groups_items" ADD CONSTRAINT "_engines_v_version_services_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v_version_services_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_services_groups_items" ADD CONSTRAINT "_engines_v_version_services_groups_items_service_id_d2054c05_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_engines_v_version_services_groups" ADD CONSTRAINT "_engines_v_version_services_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_workflow_steps" ADD CONSTRAINT "_engines_v_blocks_workflow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v_blocks_workflow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_workflow" ADD CONSTRAINT "_engines_v_blocks_workflow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_stack_layers" ADD CONSTRAINT "_engines_v_blocks_stack_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v_blocks_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_stack" ADD CONSTRAINT "_engines_v_blocks_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_report_kpis" ADD CONSTRAINT "_engines_v_blocks_report_kpis_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_report_channels" ADD CONSTRAINT "_engines_v_blocks_report_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_report_notes" ADD CONSTRAINT "_engines_v_blocks_report_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_report" ADD CONSTRAINT "_engines_v_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_reliability_metrics" ADD CONSTRAINT "_engines_v_blocks_reliability_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v_blocks_reliability"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_reliability_stages" ADD CONSTRAINT "_engines_v_blocks_reliability_stages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v_blocks_reliability"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_blocks_reliability" ADD CONSTRAINT "_engines_v_blocks_reliability_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_results" ADD CONSTRAINT "_engines_v_version_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_standards_items" ADD CONSTRAINT "_engines_v_version_standards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_ninety_days" ADD CONSTRAINT "_engines_v_version_ninety_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v_version_faq_items" ADD CONSTRAINT "_engines_v_version_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_engines_v" ADD CONSTRAINT "_engines_v_parent_id_engines_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."engines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_engines_v" ADD CONSTRAINT "_engines_v_version_hero_image_upload_id_media_id_fk" FOREIGN KEY ("version_hero_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_engines_v_texts" ADD CONSTRAINT "_engines_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_engines_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "services_stats_order_idx" ON "services_stats" USING btree ("_order");
  CREATE INDEX "services_stats_parent_id_idx" ON "services_stats" USING btree ("_parent_id");
  CREATE INDEX "services_quick_answer_facts_order_idx" ON "services_quick_answer_facts" USING btree ("_order");
  CREATE INDEX "services_quick_answer_facts_parent_id_idx" ON "services_quick_answer_facts" USING btree ("_parent_id");
  CREATE INDEX "services_deliverables_items_order_idx" ON "services_deliverables_items" USING btree ("_order");
  CREATE INDEX "services_deliverables_items_parent_id_idx" ON "services_deliverables_items" USING btree ("_parent_id");
  CREATE INDEX "services_process_steps_order_idx" ON "services_process_steps" USING btree ("_order");
  CREATE INDEX "services_process_steps_parent_id_idx" ON "services_process_steps" USING btree ("_parent_id");
  CREATE INDEX "services_process_proof_callouts_order_idx" ON "services_process_proof_callouts" USING btree ("_order");
  CREATE INDEX "services_process_proof_callouts_parent_id_idx" ON "services_process_proof_callouts" USING btree ("_parent_id");
  CREATE INDEX "services_process_proof_messages_order_idx" ON "services_process_proof_messages" USING btree ("_order");
  CREATE INDEX "services_process_proof_messages_parent_id_idx" ON "services_process_proof_messages" USING btree ("_parent_id");
  CREATE INDEX "services_cost_drivers_order_idx" ON "services_cost_drivers" USING btree ("_order");
  CREATE INDEX "services_cost_drivers_parent_id_idx" ON "services_cost_drivers" USING btree ("_parent_id");
  CREATE INDEX "services_faq_items_order_idx" ON "services_faq_items" USING btree ("_order");
  CREATE INDEX "services_faq_items_parent_id_idx" ON "services_faq_items" USING btree ("_parent_id");
  CREATE INDEX "services_related_combo_pills_order_idx" ON "services_related_combo_pills" USING btree ("_order");
  CREATE INDEX "services_related_combo_pills_parent_id_idx" ON "services_related_combo_pills" USING btree ("_parent_id");
  CREATE INDEX "services_related_services_order_idx" ON "services_related_services" USING btree ("_order");
  CREATE INDEX "services_related_services_parent_id_idx" ON "services_related_services" USING btree ("_parent_id");
  CREATE INDEX "services_related_services_service_idx" ON "services_related_services" USING btree ("service_id");
  CREATE INDEX "services_related_guides_order_idx" ON "services_related_guides" USING btree ("_order");
  CREATE INDEX "services_related_guides_parent_id_idx" ON "services_related_guides" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_engine_idx" ON "services" USING btree ("engine");
  CREATE INDEX "services_hero_image_hero_image_upload_idx" ON "services" USING btree ("hero_image_upload_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE INDEX "services_texts_order_parent" ON "services_texts" USING btree ("order","parent_id");
  CREATE INDEX "_services_v_version_stats_order_idx" ON "_services_v_version_stats" USING btree ("_order");
  CREATE INDEX "_services_v_version_stats_parent_id_idx" ON "_services_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_quick_answer_facts_order_idx" ON "_services_v_version_quick_answer_facts" USING btree ("_order");
  CREATE INDEX "_services_v_version_quick_answer_facts_parent_id_idx" ON "_services_v_version_quick_answer_facts" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_deliverables_items_order_idx" ON "_services_v_version_deliverables_items" USING btree ("_order");
  CREATE INDEX "_services_v_version_deliverables_items_parent_id_idx" ON "_services_v_version_deliverables_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_process_steps_order_idx" ON "_services_v_version_process_steps" USING btree ("_order");
  CREATE INDEX "_services_v_version_process_steps_parent_id_idx" ON "_services_v_version_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_process_proof_callouts_order_idx" ON "_services_v_version_process_proof_callouts" USING btree ("_order");
  CREATE INDEX "_services_v_version_process_proof_callouts_parent_id_idx" ON "_services_v_version_process_proof_callouts" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_process_proof_messages_order_idx" ON "_services_v_version_process_proof_messages" USING btree ("_order");
  CREATE INDEX "_services_v_version_process_proof_messages_parent_id_idx" ON "_services_v_version_process_proof_messages" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_cost_drivers_order_idx" ON "_services_v_version_cost_drivers" USING btree ("_order");
  CREATE INDEX "_services_v_version_cost_drivers_parent_id_idx" ON "_services_v_version_cost_drivers" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_faq_items_order_idx" ON "_services_v_version_faq_items" USING btree ("_order");
  CREATE INDEX "_services_v_version_faq_items_parent_id_idx" ON "_services_v_version_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_related_combo_pills_order_idx" ON "_services_v_version_related_combo_pills" USING btree ("_order");
  CREATE INDEX "_services_v_version_related_combo_pills_parent_id_idx" ON "_services_v_version_related_combo_pills" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_related_services_order_idx" ON "_services_v_version_related_services" USING btree ("_order");
  CREATE INDEX "_services_v_version_related_services_parent_id_idx" ON "_services_v_version_related_services" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_related_services_service_idx" ON "_services_v_version_related_services" USING btree ("service_id");
  CREATE INDEX "_services_v_version_related_guides_order_idx" ON "_services_v_version_related_guides" USING btree ("_order");
  CREATE INDEX "_services_v_version_related_guides_parent_id_idx" ON "_services_v_version_related_guides" USING btree ("_parent_id");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_engine_idx" ON "_services_v" USING btree ("version_engine");
  CREATE INDEX "_services_v_version_hero_image_version_hero_image_upload_idx" ON "_services_v" USING btree ("version_hero_image_upload_id");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE INDEX "_services_v_texts_order_parent" ON "_services_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "engines_stats_order_idx" ON "engines_stats" USING btree ("_order");
  CREATE INDEX "engines_stats_parent_id_idx" ON "engines_stats" USING btree ("_parent_id");
  CREATE INDEX "engines_short_answer_facts_order_idx" ON "engines_short_answer_facts" USING btree ("_order");
  CREATE INDEX "engines_short_answer_facts_parent_id_idx" ON "engines_short_answer_facts" USING btree ("_parent_id");
  CREATE INDEX "engines_compare_options_order_idx" ON "engines_compare_options" USING btree ("_order");
  CREATE INDEX "engines_compare_options_parent_id_idx" ON "engines_compare_options" USING btree ("_parent_id");
  CREATE INDEX "engines_services_groups_items_order_idx" ON "engines_services_groups_items" USING btree ("_order");
  CREATE INDEX "engines_services_groups_items_parent_id_idx" ON "engines_services_groups_items" USING btree ("_parent_id");
  CREATE INDEX "engines_services_groups_items_service_idx" ON "engines_services_groups_items" USING btree ("service_id");
  CREATE INDEX "engines_services_groups_order_idx" ON "engines_services_groups" USING btree ("_order");
  CREATE INDEX "engines_services_groups_parent_id_idx" ON "engines_services_groups" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_workflow_steps_order_idx" ON "engines_blocks_workflow_steps" USING btree ("_order");
  CREATE INDEX "engines_blocks_workflow_steps_parent_id_idx" ON "engines_blocks_workflow_steps" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_workflow_order_idx" ON "engines_blocks_workflow" USING btree ("_order");
  CREATE INDEX "engines_blocks_workflow_parent_id_idx" ON "engines_blocks_workflow" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_workflow_path_idx" ON "engines_blocks_workflow" USING btree ("_path");
  CREATE INDEX "engines_blocks_stack_layers_order_idx" ON "engines_blocks_stack_layers" USING btree ("_order");
  CREATE INDEX "engines_blocks_stack_layers_parent_id_idx" ON "engines_blocks_stack_layers" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_stack_order_idx" ON "engines_blocks_stack" USING btree ("_order");
  CREATE INDEX "engines_blocks_stack_parent_id_idx" ON "engines_blocks_stack" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_stack_path_idx" ON "engines_blocks_stack" USING btree ("_path");
  CREATE INDEX "engines_blocks_report_kpis_order_idx" ON "engines_blocks_report_kpis" USING btree ("_order");
  CREATE INDEX "engines_blocks_report_kpis_parent_id_idx" ON "engines_blocks_report_kpis" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_report_channels_order_idx" ON "engines_blocks_report_channels" USING btree ("_order");
  CREATE INDEX "engines_blocks_report_channels_parent_id_idx" ON "engines_blocks_report_channels" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_report_notes_order_idx" ON "engines_blocks_report_notes" USING btree ("_order");
  CREATE INDEX "engines_blocks_report_notes_parent_id_idx" ON "engines_blocks_report_notes" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_report_order_idx" ON "engines_blocks_report" USING btree ("_order");
  CREATE INDEX "engines_blocks_report_parent_id_idx" ON "engines_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_report_path_idx" ON "engines_blocks_report" USING btree ("_path");
  CREATE INDEX "engines_blocks_reliability_metrics_order_idx" ON "engines_blocks_reliability_metrics" USING btree ("_order");
  CREATE INDEX "engines_blocks_reliability_metrics_parent_id_idx" ON "engines_blocks_reliability_metrics" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_reliability_stages_order_idx" ON "engines_blocks_reliability_stages" USING btree ("_order");
  CREATE INDEX "engines_blocks_reliability_stages_parent_id_idx" ON "engines_blocks_reliability_stages" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_reliability_order_idx" ON "engines_blocks_reliability" USING btree ("_order");
  CREATE INDEX "engines_blocks_reliability_parent_id_idx" ON "engines_blocks_reliability" USING btree ("_parent_id");
  CREATE INDEX "engines_blocks_reliability_path_idx" ON "engines_blocks_reliability" USING btree ("_path");
  CREATE INDEX "engines_results_order_idx" ON "engines_results" USING btree ("_order");
  CREATE INDEX "engines_results_parent_id_idx" ON "engines_results" USING btree ("_parent_id");
  CREATE INDEX "engines_standards_items_order_idx" ON "engines_standards_items" USING btree ("_order");
  CREATE INDEX "engines_standards_items_parent_id_idx" ON "engines_standards_items" USING btree ("_parent_id");
  CREATE INDEX "engines_ninety_days_order_idx" ON "engines_ninety_days" USING btree ("_order");
  CREATE INDEX "engines_ninety_days_parent_id_idx" ON "engines_ninety_days" USING btree ("_parent_id");
  CREATE INDEX "engines_faq_items_order_idx" ON "engines_faq_items" USING btree ("_order");
  CREATE INDEX "engines_faq_items_parent_id_idx" ON "engines_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "engines_key_idx" ON "engines" USING btree ("key");
  CREATE INDEX "engines_hero_image_hero_image_upload_idx" ON "engines" USING btree ("hero_image_upload_id");
  CREATE INDEX "engines_updated_at_idx" ON "engines" USING btree ("updated_at");
  CREATE INDEX "engines_created_at_idx" ON "engines" USING btree ("created_at");
  CREATE INDEX "engines__status_idx" ON "engines" USING btree ("_status");
  CREATE INDEX "engines_texts_order_parent" ON "engines_texts" USING btree ("order","parent_id");
  CREATE INDEX "_engines_v_version_stats_order_idx" ON "_engines_v_version_stats" USING btree ("_order");
  CREATE INDEX "_engines_v_version_stats_parent_id_idx" ON "_engines_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_version_short_answer_facts_order_idx" ON "_engines_v_version_short_answer_facts" USING btree ("_order");
  CREATE INDEX "_engines_v_version_short_answer_facts_parent_id_idx" ON "_engines_v_version_short_answer_facts" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_version_compare_options_order_idx" ON "_engines_v_version_compare_options" USING btree ("_order");
  CREATE INDEX "_engines_v_version_compare_options_parent_id_idx" ON "_engines_v_version_compare_options" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_version_services_groups_items_order_idx" ON "_engines_v_version_services_groups_items" USING btree ("_order");
  CREATE INDEX "_engines_v_version_services_groups_items_parent_id_idx" ON "_engines_v_version_services_groups_items" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_version_services_groups_items_service_idx" ON "_engines_v_version_services_groups_items" USING btree ("service_id");
  CREATE INDEX "_engines_v_version_services_groups_order_idx" ON "_engines_v_version_services_groups" USING btree ("_order");
  CREATE INDEX "_engines_v_version_services_groups_parent_id_idx" ON "_engines_v_version_services_groups" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_workflow_steps_order_idx" ON "_engines_v_blocks_workflow_steps" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_workflow_steps_parent_id_idx" ON "_engines_v_blocks_workflow_steps" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_workflow_order_idx" ON "_engines_v_blocks_workflow" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_workflow_parent_id_idx" ON "_engines_v_blocks_workflow" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_workflow_path_idx" ON "_engines_v_blocks_workflow" USING btree ("_path");
  CREATE INDEX "_engines_v_blocks_stack_layers_order_idx" ON "_engines_v_blocks_stack_layers" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_stack_layers_parent_id_idx" ON "_engines_v_blocks_stack_layers" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_stack_order_idx" ON "_engines_v_blocks_stack" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_stack_parent_id_idx" ON "_engines_v_blocks_stack" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_stack_path_idx" ON "_engines_v_blocks_stack" USING btree ("_path");
  CREATE INDEX "_engines_v_blocks_report_kpis_order_idx" ON "_engines_v_blocks_report_kpis" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_report_kpis_parent_id_idx" ON "_engines_v_blocks_report_kpis" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_report_channels_order_idx" ON "_engines_v_blocks_report_channels" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_report_channels_parent_id_idx" ON "_engines_v_blocks_report_channels" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_report_notes_order_idx" ON "_engines_v_blocks_report_notes" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_report_notes_parent_id_idx" ON "_engines_v_blocks_report_notes" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_report_order_idx" ON "_engines_v_blocks_report" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_report_parent_id_idx" ON "_engines_v_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_report_path_idx" ON "_engines_v_blocks_report" USING btree ("_path");
  CREATE INDEX "_engines_v_blocks_reliability_metrics_order_idx" ON "_engines_v_blocks_reliability_metrics" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_reliability_metrics_parent_id_idx" ON "_engines_v_blocks_reliability_metrics" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_reliability_stages_order_idx" ON "_engines_v_blocks_reliability_stages" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_reliability_stages_parent_id_idx" ON "_engines_v_blocks_reliability_stages" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_reliability_order_idx" ON "_engines_v_blocks_reliability" USING btree ("_order");
  CREATE INDEX "_engines_v_blocks_reliability_parent_id_idx" ON "_engines_v_blocks_reliability" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_blocks_reliability_path_idx" ON "_engines_v_blocks_reliability" USING btree ("_path");
  CREATE INDEX "_engines_v_version_results_order_idx" ON "_engines_v_version_results" USING btree ("_order");
  CREATE INDEX "_engines_v_version_results_parent_id_idx" ON "_engines_v_version_results" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_version_standards_items_order_idx" ON "_engines_v_version_standards_items" USING btree ("_order");
  CREATE INDEX "_engines_v_version_standards_items_parent_id_idx" ON "_engines_v_version_standards_items" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_version_ninety_days_order_idx" ON "_engines_v_version_ninety_days" USING btree ("_order");
  CREATE INDEX "_engines_v_version_ninety_days_parent_id_idx" ON "_engines_v_version_ninety_days" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_version_faq_items_order_idx" ON "_engines_v_version_faq_items" USING btree ("_order");
  CREATE INDEX "_engines_v_version_faq_items_parent_id_idx" ON "_engines_v_version_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_engines_v_parent_idx" ON "_engines_v" USING btree ("parent_id");
  CREATE INDEX "_engines_v_version_version_key_idx" ON "_engines_v" USING btree ("version_key");
  CREATE INDEX "_engines_v_version_hero_image_version_hero_image_upload_idx" ON "_engines_v" USING btree ("version_hero_image_upload_id");
  CREATE INDEX "_engines_v_version_version_updated_at_idx" ON "_engines_v" USING btree ("version_updated_at");
  CREATE INDEX "_engines_v_version_version_created_at_idx" ON "_engines_v" USING btree ("version_created_at");
  CREATE INDEX "_engines_v_version_version__status_idx" ON "_engines_v" USING btree ("version__status");
  CREATE INDEX "_engines_v_created_at_idx" ON "_engines_v" USING btree ("created_at");
  CREATE INDEX "_engines_v_updated_at_idx" ON "_engines_v" USING btree ("updated_at");
  CREATE INDEX "_engines_v_latest_idx" ON "_engines_v" USING btree ("latest");
  CREATE INDEX "_engines_v_texts_order_parent" ON "_engines_v_texts" USING btree ("order","parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_engines_fk" FOREIGN KEY ("engines_id") REFERENCES "public"."engines"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_engines_id_idx" ON "payload_locked_documents_rels" USING btree ("engines_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_quick_answer_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_deliverables_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_process_proof_callouts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_process_proof_messages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_cost_drivers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_related_combo_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_related_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_related_guides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_quick_answer_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_deliverables_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_process_proof_callouts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_process_proof_messages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_cost_drivers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_related_combo_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_related_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_related_guides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_short_answer_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_compare_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_services_groups_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_services_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_workflow_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_workflow" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_stack_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_stack" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_report_kpis" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_report_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_report_notes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_reliability_metrics" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_reliability_stages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_blocks_reliability" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_results" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_standards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_ninety_days" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engines_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_short_answer_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_compare_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_services_groups_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_services_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_workflow_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_workflow" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_stack_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_stack" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_report_kpis" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_report_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_report_notes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_reliability_metrics" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_reliability_stages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_blocks_reliability" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_results" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_standards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_ninety_days" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_version_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engines_v_texts" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "services_stats" CASCADE;
  DROP TABLE "services_quick_answer_facts" CASCADE;
  DROP TABLE "services_deliverables_items" CASCADE;
  DROP TABLE "services_process_steps" CASCADE;
  DROP TABLE "services_process_proof_callouts" CASCADE;
  DROP TABLE "services_process_proof_messages" CASCADE;
  DROP TABLE "services_cost_drivers" CASCADE;
  DROP TABLE "services_faq_items" CASCADE;
  DROP TABLE "services_related_combo_pills" CASCADE;
  DROP TABLE "services_related_services" CASCADE;
  DROP TABLE "services_related_guides" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_texts" CASCADE;
  DROP TABLE "_services_v_version_stats" CASCADE;
  DROP TABLE "_services_v_version_quick_answer_facts" CASCADE;
  DROP TABLE "_services_v_version_deliverables_items" CASCADE;
  DROP TABLE "_services_v_version_process_steps" CASCADE;
  DROP TABLE "_services_v_version_process_proof_callouts" CASCADE;
  DROP TABLE "_services_v_version_process_proof_messages" CASCADE;
  DROP TABLE "_services_v_version_cost_drivers" CASCADE;
  DROP TABLE "_services_v_version_faq_items" CASCADE;
  DROP TABLE "_services_v_version_related_combo_pills" CASCADE;
  DROP TABLE "_services_v_version_related_services" CASCADE;
  DROP TABLE "_services_v_version_related_guides" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_texts" CASCADE;
  DROP TABLE "engines_stats" CASCADE;
  DROP TABLE "engines_short_answer_facts" CASCADE;
  DROP TABLE "engines_compare_options" CASCADE;
  DROP TABLE "engines_services_groups_items" CASCADE;
  DROP TABLE "engines_services_groups" CASCADE;
  DROP TABLE "engines_blocks_workflow_steps" CASCADE;
  DROP TABLE "engines_blocks_workflow" CASCADE;
  DROP TABLE "engines_blocks_stack_layers" CASCADE;
  DROP TABLE "engines_blocks_stack" CASCADE;
  DROP TABLE "engines_blocks_report_kpis" CASCADE;
  DROP TABLE "engines_blocks_report_channels" CASCADE;
  DROP TABLE "engines_blocks_report_notes" CASCADE;
  DROP TABLE "engines_blocks_report" CASCADE;
  DROP TABLE "engines_blocks_reliability_metrics" CASCADE;
  DROP TABLE "engines_blocks_reliability_stages" CASCADE;
  DROP TABLE "engines_blocks_reliability" CASCADE;
  DROP TABLE "engines_results" CASCADE;
  DROP TABLE "engines_standards_items" CASCADE;
  DROP TABLE "engines_ninety_days" CASCADE;
  DROP TABLE "engines_faq_items" CASCADE;
  DROP TABLE "engines" CASCADE;
  DROP TABLE "engines_texts" CASCADE;
  DROP TABLE "_engines_v_version_stats" CASCADE;
  DROP TABLE "_engines_v_version_short_answer_facts" CASCADE;
  DROP TABLE "_engines_v_version_compare_options" CASCADE;
  DROP TABLE "_engines_v_version_services_groups_items" CASCADE;
  DROP TABLE "_engines_v_version_services_groups" CASCADE;
  DROP TABLE "_engines_v_blocks_workflow_steps" CASCADE;
  DROP TABLE "_engines_v_blocks_workflow" CASCADE;
  DROP TABLE "_engines_v_blocks_stack_layers" CASCADE;
  DROP TABLE "_engines_v_blocks_stack" CASCADE;
  DROP TABLE "_engines_v_blocks_report_kpis" CASCADE;
  DROP TABLE "_engines_v_blocks_report_channels" CASCADE;
  DROP TABLE "_engines_v_blocks_report_notes" CASCADE;
  DROP TABLE "_engines_v_blocks_report" CASCADE;
  DROP TABLE "_engines_v_blocks_reliability_metrics" CASCADE;
  DROP TABLE "_engines_v_blocks_reliability_stages" CASCADE;
  DROP TABLE "_engines_v_blocks_reliability" CASCADE;
  DROP TABLE "_engines_v_version_results" CASCADE;
  DROP TABLE "_engines_v_version_standards_items" CASCADE;
  DROP TABLE "_engines_v_version_ninety_days" CASCADE;
  DROP TABLE "_engines_v_version_faq_items" CASCADE;
  DROP TABLE "_engines_v" CASCADE;
  DROP TABLE "_engines_v_texts" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_services_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_engines_fk";
  
  DROP INDEX "payload_locked_documents_rels_services_id_idx";
  DROP INDEX "payload_locked_documents_rels_engines_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "services_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "engines_id";
  DROP TYPE "public"."enum_services_quick_answer_facts_icon";
  DROP TYPE "public"."enum_services_deliverables_items_icon";
  DROP TYPE "public"."enum_services_process_steps_icon";
  DROP TYPE "public"."enum_services_process_proof_messages_from";
  DROP TYPE "public"."enum_services_related_combo_pills_icon";
  DROP TYPE "public"."enum_services_engine";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_version_quick_answer_facts_icon";
  DROP TYPE "public"."enum__services_v_version_deliverables_items_icon";
  DROP TYPE "public"."enum__services_v_version_process_steps_icon";
  DROP TYPE "public"."enum__services_v_version_process_proof_messages_from";
  DROP TYPE "public"."enum__services_v_version_related_combo_pills_icon";
  DROP TYPE "public"."enum__services_v_version_engine";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum_engines_blocks_workflow_steps_actor";
  DROP TYPE "public"."enum_engines_standards_items_icon";
  DROP TYPE "public"."enum_engines_key";
  DROP TYPE "public"."enum_engines_hero_layout";
  DROP TYPE "public"."enum_engines_status";
  DROP TYPE "public"."enum__engines_v_blocks_workflow_steps_actor";
  DROP TYPE "public"."enum__engines_v_version_standards_items_icon";
  DROP TYPE "public"."enum__engines_v_version_key";
  DROP TYPE "public"."enum__engines_v_version_hero_layout";
  DROP TYPE "public"."enum__engines_v_version_status";`)
}

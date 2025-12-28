import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766934577071 implements MigrationInterface {
  name = 'Migration1766934577071';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "time_zones" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_4d87be89a9a880a6f7f1e3a0f20" UNIQUE ("name"), CONSTRAINT "PK_ea2647de7b8e20ba8a03487b530" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "career_goals" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_30754527cd7d8ecd9e5ab91b53a" UNIQUE ("name"), CONSTRAINT "PK_d8c4b0425ce3c5ebbc9c2ec59cf" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "industries" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_447df075c342af02a92901dc810" UNIQUE ("name"), CONSTRAINT "PK_f1626dcb2d58142d7dfcca7b8d1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."registration_gender_enum" AS ENUM('Male', 'Female', 'Other', 'Prefer Not To Say')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."registration_education_level_enum" AS ENUM('High School', 'Bachelor', 'Master', 'PhD', 'Other')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."registration_preferred_company_size_enum" AS ENUM('Startup', 'Small', 'Medium', 'Enterprise')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."registration_newsletter_subscription_enum" AS ENUM('Weekly digest', 'Product updates', 'Industry', 'News', 'All Off')`,
    );
    await queryRunner.query(
      `CREATE TABLE "registration" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "first_name" character varying(50) NOT NULL, "last_name" character varying(50) NOT NULL, "email" character varying(255) NOT NULL, "phone_number" character varying(20) NOT NULL, "date_of_birth" date NOT NULL, "gender" "public"."registration_gender_enum" NOT NULL, "profile_avatar" text, "bio" text, "current_job_title" character varying, "industry" character varying, "years_of_experience" integer, "employment_period" jsonb, "education_level" "public"."registration_education_level_enum", "skills" jsonb, "linked_in_URL" character varying, "career_goals" jsonb, "preferred_company_size" "public"."registration_preferred_company_size_enum" array, "availability_date" date NOT NULL, "time_zone" character varying(50) NOT NULL, "languages" jsonb, "is_terms_accepted" boolean NOT NULL DEFAULT false, "is_privacy_policy_accepted" boolean NOT NULL DEFAULT false, "newsletter_subscription" "public"."registration_newsletter_subscription_enum" array NOT NULL DEFAULT '{All Off}', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_ce657140898dbd9002ceaf2a13c" UNIQUE ("email"), CONSTRAINT "PK_cb23dc9d28df8801b15e9e2b8d6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "job_titles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_7a7db5a9b5137c9fbed1abf6ab2" UNIQUE ("name"), CONSTRAINT "PK_09ddf4ace4b8a6a11ba4ce439e3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "skills" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_81f05095507fd84aa2769b4a522" UNIQUE ("name"), CONSTRAINT "PK_0d3212120f4ecedf90864d7e298" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "skills"`);
    await queryRunner.query(`DROP TABLE "job_titles"`);
    await queryRunner.query(`DROP TABLE "registration"`);
    await queryRunner.query(
      `DROP TYPE "public"."registration_newsletter_subscription_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."registration_preferred_company_size_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."registration_education_level_enum"`,
    );
    await queryRunner.query(`DROP TYPE "public"."registration_gender_enum"`);
    await queryRunner.query(`DROP TABLE "industries"`);
    await queryRunner.query(`DROP TABLE "career_goals"`);
    await queryRunner.query(`DROP TABLE "time_zones"`);
  }
}

import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766678417489 implements MigrationInterface {
    name = 'Migration1766678417489'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "registration" DROP CONSTRAINT "PK_cb23dc9d28df8801b15e9e2b8d6"`);
        await queryRunner.query(`ALTER TABLE "registration" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "registration" ADD "id" uuid NOT NULL DEFAULT uuid_generate_v4()`);
        await queryRunner.query(`ALTER TABLE "registration" ADD CONSTRAINT "PK_cb23dc9d28df8801b15e9e2b8d6" PRIMARY KEY ("id")`);
        await queryRunner.query(`ALTER TABLE "registration" ALTER COLUMN "newsletter_subscription" SET DEFAULT '{All Off}'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "registration" ALTER COLUMN "newsletter_subscription" SET DEFAULT '{"All Off"}'`);
        await queryRunner.query(`ALTER TABLE "registration" DROP CONSTRAINT "PK_cb23dc9d28df8801b15e9e2b8d6"`);
        await queryRunner.query(`ALTER TABLE "registration" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "registration" ADD "id" SERIAL NOT NULL`);
        await queryRunner.query(`ALTER TABLE "registration" ADD CONSTRAINT "PK_cb23dc9d28df8801b15e9e2b8d6" PRIMARY KEY ("id")`);
    }

}

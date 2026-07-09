import { MigrationInterface, QueryRunner } from "typeorm";

export class MyCustomMigrationName1783624270246 implements MigrationInterface {
    name = 'MyCustomMigrationName1783624270246'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cars" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cars" DROP COLUMN "updatedAt"`);
    }

}

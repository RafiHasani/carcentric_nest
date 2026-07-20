import { MigrationInterface, QueryRunner } from "typeorm";

export class Addresscordinates1784566754910 implements MigrationInterface {
    name = 'Addresscordinates1784566754910'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cars" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cars" DROP COLUMN "updatedAt"`);
    }

}

import { MigrationInterface, QueryRunner } from "typeorm";

export class FixUserMentorsRoleColumn1798226900000 implements MigrationInterface {
    name = 'FixUserMentorsRoleColumn1798226900000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable("UserMentors");
        if (table) {
            const roleIdCol = table.findColumnByName("role_id");
            if (!roleIdCol) {
                await queryRunner.query(`ALTER TABLE \`UserMentors\` ADD COLUMN \`role_id\` bigint UNSIGNED NULL`);
            }
            const roleCol = table.findColumnByName("role");
            if (roleCol) {
                await queryRunner.query(`ALTER TABLE \`UserMentors\` DROP COLUMN \`role\``);
            }
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable("UserMentors");
        if (table) {
            const roleCol = table.findColumnByName("role");
            if (!roleCol) {
                await queryRunner.query(`ALTER TABLE \`UserMentors\` ADD COLUMN \`role\` varchar(50) NULL`);
            }
        }
    }
}

import { MigrationInterface, QueryRunner } from "typeorm";
export declare class CreateTarefas1796006585934 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}

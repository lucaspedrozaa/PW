"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTarefas1796006585934 = void 0;
class CreateTarefas1796006585934 {
    name = 'CreateTarefas1796006585934';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "tarefas" ("id" SERIAL NOT NULL, "titulo" character varying NOT NULL, "descricao" text, "concluida" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_2f57a4443470e61ac5de297e30a" PRIMARY KEY ("id"))`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "tarefas"`);
    }
}
exports.CreateTarefas1796006585934 = CreateTarefas1796006585934;
//# sourceMappingURL=1796006585934-CreateTarefas.js.map
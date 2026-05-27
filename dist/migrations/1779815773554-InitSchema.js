"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitSchema1779815773554 = void 0;
class InitSchema1779815773554 {
    constructor() {
        this.name = 'InitSchema1779815773554';
    }
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "director" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "UQ_2bcc5f30ca5f96b7d090b1cafe7" UNIQUE ("name"), CONSTRAINT "PK_b85b179882f31c43324ef124fea" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "movie" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "description" character varying(255) NOT NULL, "releaseYear" integer NOT NULL, "genre" character varying NOT NULL, "directorId" integer, CONSTRAINT "PK_cb3bb4d61cf764dc035cbedd422" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "movie" ADD CONSTRAINT "FK_a32a80a88aff67851cf5b75d1cb" FOREIGN KEY ("directorId") REFERENCES "director"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "movie" DROP CONSTRAINT "FK_a32a80a88aff67851cf5b75d1cb"`);
        await queryRunner.query(`DROP TABLE "movie"`);
        await queryRunner.query(`DROP TABLE "director"`);
    }
}
exports.InitSchema1779815773554 = InitSchema1779815773554;

/*
  Warnings:

  - You are about to drop the column `imageId` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Image` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."User" DROP CONSTRAINT "User_imageId_fkey";

-- DropIndex
DROP INDEX "public"."User_imageId_key";

-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "imageId",
ADD COLUMN     "imgPng" TEXT,
ADD COLUMN     "imgWebp" TEXT;

-- DropTable
DROP TABLE "public"."Image";

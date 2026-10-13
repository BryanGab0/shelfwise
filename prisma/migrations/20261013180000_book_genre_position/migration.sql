-- AlterTable: keep each book's genres in order, the main genre first.
ALTER TABLE "BookGenre" ADD COLUMN "position" INTEGER;

-- Existing rows have no order to recover; number them by genre position.
UPDATE "BookGenre" AS bg
SET "position" = ranked."position"
FROM (
  SELECT bg2."bookId", bg2."genreId",
         (ROW_NUMBER() OVER (PARTITION BY bg2."bookId" ORDER BY g."position") - 1)::INTEGER AS "position"
  FROM "BookGenre" bg2
  JOIN "Genre" g ON g."id" = bg2."genreId"
) AS ranked
WHERE bg."bookId" = ranked."bookId" AND bg."genreId" = ranked."genreId";

ALTER TABLE "BookGenre" ALTER COLUMN "position" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "BookGenre_bookId_position_key" ON "BookGenre"("bookId", "position");

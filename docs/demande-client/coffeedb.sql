-- Tables ----

CREATE TABLE "country" (
    "id" SERIAL PRIMARY KEY,
    "name" VARCHAR(100) NOT NULL    
);

CREATE TABLE "trait" (
    "id" SERIAL PRIMARY KEY,
    "trait_name" VARCHAR(50) NOT NULL,
);

CREATE TABLE "coffee" (
    "id" PRIMARY KEY,
    "name" VARCHAR(50) NOT NULL,
    "description" VARCHAR(300) NOT NULL,
    "price" DECIMAL (10, 2),
    "availability" BOOLEAN,
    "country_id" INT REFERENCES "country"(id)
);

CREATE TABLE "feature" (
    "id" SERIAL PRIMARY KEY,
    "coffee_id" INT REFERENCES "coffee"(id),
    "trait_id" INT REFERENCES "trait"(id)
);

-- Valeurs ---

INSERT INTO "country" ("name") VALUES
('Italie'),
('Colombie'),
('Éthiopie'),
('Brésil'),
('Guatemala'),
('Kenya'),
('Indonésie'),
('Costa Rica'),
('Vietnam'),
('Tanzanie'),
('Jamaïque'),
('Rwanda'),
('Panama'),
('Pérou'),
('Hawaï'),
('Nicaragua');

INSERT INTO "trait" ("trait_name") VALUES
('Corsé'),
('Épicé'),
('Acide'),
('Doux'),
('Fruité'),
('Chocolaté');

INSERT INTO "coffee" ("id", "name", "description", "price", "availability", "country_id") VALUES
('100955890', 'Espresso', 'Café fort et concentré préparé en faisant passer de l''eau chaude à travers du café finement moulu.', '20.99', 'true', 1),
('100955894', 'Columbian', 'Café moyennement corsé avec une acidité vive et une saveur riche.', '18.75', 'true', 2),
('105589090', 'Ethiopian Yirgacheffe', 'Réputé pour son arôme floral, son acidité vive et ses notes de saveur citronnée.', '22.50', 'true', 3),
('134009550', 'Brazilian Santos', 'Café doux et lisse avec un profil de saveur de noisette.', '17.80', 'true', 4),
('256505890', 'Guatemalan Antigua', 'Café corsé avec des nuances chocolatées et une pointe d''épice.', '21.25', 'true', 5),
('295432730', 'Kenyan AA', 'Café complexe connu pour son acidité rappelant le vin et ses saveurs fruitées.', '23.70', 'true', 6),
('302932754', 'Sumatra Mandheling', 'Café profond et terreux avec un corps lourd et une faible acidité.', '19.95', 'true', 7),
('327302954', 'Costa Rican Tarrazu', 'Café vif et net avec une finition propre et une acidité vive.', '24.50', 'true', 8),
('549549090', 'Vietnamese Robusta', 'Café audacieux et fort avec une saveur robuste distinctive.', '16.75', 'true', 9),
('582954954', 'Tanzanian Peaberry', 'Acidité vive avec un profil de saveur rappelant le vin et un corps moyen.', '26.80', 'true', 10),
('589100954', 'Jamaican Blue Mountain', 'Reconnu pour sa saveur douce, son acidité vive et son absence d''amertume.', '39.25', 'true', 11),
('650753915', 'Rwandan Bourbon', 'Café avec des notes florales prononcées, une acidité vive et un corps moyen.', '21.90', 'true', 12),
('795501340', 'Panamanian Geisha', 'Café rare aux arômes floraux complexes, une acidité brillante et un profil de saveur distinctif.', '42.00', 'true', 13),
('954589100', 'Peruvian Arabica', 'Café équilibré avec des notes de chocolat, une acidité modérée et un corps velouté.', '19.40', 'false', 14),
('958090105', 'Hawaiian Kona', 'Café rare au goût riche, une acidité douce et des nuances subtiles.', '55.75', 'false', 15),
('691550753', 'Nicaraguan Maragogipe', 'Café avec des notes de fruits, une acidité vive et un corps plein.', '28.60', 'false', 16);

INSERT INTO "feature" ("coffee_id") VALUES
 ('100955890'),
 ('100955894'),
 ('105589090'),
 ('134009550'),
 ('256505890'),
 ('295432730'),
 ('302932754'),
 ('327302954'),
 ('549549090'),
 ('582954954'),
 ('589100954'),
 ('650753915'),
 ('795501340'),
 ('954589100'),
 ('958090105'),
 ('691550753');

 INSERT INTO "feature" ("trait_id") VALUES
(1),
(2),
(3),
(4),
(5),
(6);

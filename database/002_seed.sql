USE fitlife_db;

INSERT INTO activity_levels (id, name, description, factor) VALUES
  (1, 'Sangat jarang', 'Hampir tanpa olahraga (kerja duduk)', 1.200),
  (2, 'Ringan', 'Olahraga ringan 1-3 hari/minggu', 1.375),
  (3, 'Sedang', 'Olahraga sedang 3-5 hari/minggu', 1.550),
  (4, 'Aktif', 'Olahraga berat 6-7 hari/minggu', 1.725),
  (5, 'Sangat aktif', 'Latihan sangat berat atau pekerjaan fisik berat', 1.900)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  description = VALUES(description),
  factor = VALUES(factor);

INSERT INTO goals (id, name, calorie_adjustment) VALUES
  (1, 'TURUNKAN', -500),
  (2, 'JAGA', 0),
  (3, 'NAIKKAN', 500)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  calorie_adjustment = VALUES(calorie_adjustment);

INSERT INTO meal_types (id, name, sort_order) VALUES
  (1, 'Sarapan', 1),
  (2, 'Makan Siang', 2),
  (3, 'Makan Malam', 3),
  (4, 'Camilan', 4)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  sort_order = VALUES(sort_order);
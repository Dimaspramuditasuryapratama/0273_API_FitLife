CREATE DATABASE IF NOT EXISTS fitlife_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE fitlife_db;

-- 1. Tabel referensi: activity_levels
CREATE TABLE IF NOT EXISTS activity_levels (
  id SMALLINT PRIMARY KEY,
  name VARCHAR(30) NOT NULL UNIQUE,
  description VARCHAR(100) NOT NULL,
  factor DECIMAL(4,3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Tabel referensi: goals
CREATE TABLE IF NOT EXISTS goals (
  id SMALLINT PRIMARY KEY,
  name VARCHAR(10) NOT NULL UNIQUE,
  calorie_adjustment SMALLINT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Tabel referensi: meal_types
CREATE TABLE IF NOT EXISTS meal_types (
  id SMALLINT PRIMARY KEY,
  name VARCHAR(20) NOT NULL UNIQUE,
  sort_order SMALLINT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Tabel utama: users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Tabel profil: user_profiles (1:1 dengan users)
CREATE TABLE IF NOT EXISTS user_profiles (
  user_id INT PRIMARY KEY,
  sex VARCHAR(6) NOT NULL,
  age SMALLINT NOT NULL,
  height_cm DECIMAL(4,1) NOT NULL,
  activity_level_id SMALLINT NOT NULL,
  goal_id SMALLINT NOT NULL,
  target_weight_kg DECIMAL(4,1) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_profiles_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_profiles_activity FOREIGN KEY (activity_level_id) REFERENCES activity_levels(id),
  CONSTRAINT fk_profiles_goal FOREIGN KEY (goal_id) REFERENCES goals(id),
  CONSTRAINT chk_profiles_sex CHECK (sex IN ('PRIA', 'WANITA')),
  CONSTRAINT chk_profiles_age CHECK (age BETWEEN 18 AND 99),
  CONSTRAINT chk_profiles_height CHECK (height_cm BETWEEN 100 AND 250),
  CONSTRAINT chk_profiles_target_weight CHECK (target_weight_kg IS NULL OR target_weight_kg BETWEEN 25 AND 300)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Tabel catatan makanan: food_entries
CREATE TABLE IF NOT EXISTS food_entries (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  meal_type_id SMALLINT NOT NULL,
  name VARCHAR(60) NOT NULL,
  calories_per_serving INT NOT NULL,
  servings DECIMAL(4,1) NOT NULL DEFAULT 1.0,
  entry_date DATE NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_food_user_date (user_id, entry_date),
  CONSTRAINT fk_foods_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_foods_meal_type FOREIGN KEY (meal_type_id) REFERENCES meal_types(id),
  CONSTRAINT chk_foods_calories CHECK (calories_per_serving BETWEEN 1 AND 5000),
  CONSTRAINT chk_foods_servings CHECK (servings BETWEEN 0.1 AND 20.0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Tabel catatan berat badan: weight_entries
CREATE TABLE IF NOT EXISTS weight_entries (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  weight_kg DECIMAL(4,1) NOT NULL,
  entry_date DATE NOT NULL,
  note VARCHAR(100) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_weight_user_date (user_id, entry_date),
  INDEX idx_weight_user_date (user_id, entry_date),
  CONSTRAINT fk_weights_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT chk_weights_kg CHECK (weight_kg BETWEEN 25 AND 300)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
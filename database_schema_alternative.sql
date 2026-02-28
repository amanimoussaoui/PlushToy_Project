-- Script SQL pour créer les tables users et products dans la base de données safechild_db
-- PostgreSQL
-- 
-- IMPORTANT: 
-- 1. Créez d'abord la base de données avec: CREATE DATABASE safechild_db;
-- 2. Connectez-vous à la base: \c safechild_db;
-- 3. Puis exécutez ce script

-- Créer la table users
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Créer la table products
CREATE TABLE IF NOT EXISTS products (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    regular_price VARCHAR(255) NOT NULL,
    weight VARCHAR(255),
    color VARCHAR(255),
    material VARCHAR(255),
    description TEXT,
    image_path VARCHAR(255),
    image_path_side VARCHAR(255),
    image_path_back VARCHAR(255),
    video_path VARCHAR(255),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Créer des index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);



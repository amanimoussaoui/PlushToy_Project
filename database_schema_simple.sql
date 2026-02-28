-- Script SQL pour créer la base de données safechild_db et les tables users et products
-- PostgreSQL
--
-- INSTRUCTIONS:
-- 1. Exécutez d'abord la création de la base (ligne 8-14) en étant connecté à la base 'postgres'
-- 2. Puis connectez-vous à safechild_db et exécutez le reste du script

-- Créer la base de données (à exécuter en étant connecté à la base 'postgres')
CREATE DATABASE safechild_db
    WITH 
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'en_US.UTF-8'
    LC_CTYPE = 'en_US.UTF-8'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1;

-- À partir d'ici, vous devez être connecté à la base safechild_db
-- (via \c safechild_db; dans psql, ou en vous connectant directement à cette base)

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



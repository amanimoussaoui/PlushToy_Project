-- Script SQL pour créer la base de données safechild_db et les tables users et products
-- PostgreSQL
--
-- INSTRUCTIONS D'UTILISATION:
-- Option 1: Exécuter via psql
--   psql -U postgres -f database_schema.sql
--
-- Option 2: Exécuter manuellement
--   1. Créer la base: CREATE DATABASE safechild_db;
--   2. Se connecter: \c safechild_db;
--   3. Exécuter la partie création des tables ci-dessous

-- ============================================
-- PARTIE 1: Création de la base de données
-- ============================================
-- Créer la base de données (à exécuter en tant que superutilisateur)
-- Note: Si la base existe déjà, cette commande échouera
-- Vous pouvez utiliser: DROP DATABASE IF EXISTS safechild_db; avant si nécessaire
CREATE DATABASE safechild_db
    WITH 
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'en_US.UTF-8'
    LC_CTYPE = 'en_US.UTF-8'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1;

-- ============================================
-- PARTIE 2: Création des tables
-- ============================================
-- Note: Si vous exécutez ce script via psql, la commande \c fonctionnera
-- Sinon, connectez-vous manuellement à safechild_db avant d'exécuter cette partie
\c safechild_db;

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

-- Commentaires sur les tables
COMMENT ON TABLE users IS 'Table des utilisateurs de l''application SafeChild';
COMMENT ON TABLE products IS 'Table des produits de l''application SafeChild';

COMMENT ON COLUMN users.id IS 'Identifiant unique de l''utilisateur';
COMMENT ON COLUMN users.email IS 'Adresse email de l''utilisateur (unique)';
COMMENT ON COLUMN users.password IS 'Mot de passe hashé de l''utilisateur';
COMMENT ON COLUMN users.first_name IS 'Prénom de l''utilisateur';
COMMENT ON COLUMN users.last_name IS 'Nom de famille de l''utilisateur';
COMMENT ON COLUMN users.created_at IS 'Date et heure de création de l''utilisateur';
COMMENT ON COLUMN users.updated_at IS 'Date et heure de dernière mise à jour de l''utilisateur';

COMMENT ON COLUMN products.id IS 'Identifiant unique du produit';
COMMENT ON COLUMN products.name IS 'Nom du produit';
COMMENT ON COLUMN products.regular_price IS 'Prix régulier du produit';
COMMENT ON COLUMN products.weight IS 'Poids du produit';
COMMENT ON COLUMN products.color IS 'Couleur du produit';
COMMENT ON COLUMN products.material IS 'Matériau du produit';
COMMENT ON COLUMN products.description IS 'Description détaillée du produit';
COMMENT ON COLUMN products.image_path IS 'Chemin vers l''image de face du produit';
COMMENT ON COLUMN products.image_path_side IS 'Chemin vers l''image de profil du produit';
COMMENT ON COLUMN products.image_path_back IS 'Chemin vers l''image arrière du produit';
COMMENT ON COLUMN products.video_path IS 'Chemin vers la vidéo 3D du produit';
COMMENT ON COLUMN products.created_at IS 'Date et heure de création du produit';
COMMENT ON COLUMN products.updated_at IS 'Date et heure de dernière mise à jour du produit';


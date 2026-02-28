-- Migration: Ajouter les colonnes pour les 3 images et la vidéo
-- À exécuter si votre table products a été créée avec l'ancien schéma (une seule colonne image_path)
--
-- Connexion: \c safechild_db;  (PostgreSQL)
-- Puis exécuter ce script

-- Ajouter image_path_side (photo de profil)
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_path_side VARCHAR(255);

-- Ajouter image_path_back (photo arrière)
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_path_back VARCHAR(255);

-- Ajouter video_path (vidéo 3D)
ALTER TABLE products ADD COLUMN IF NOT EXISTS video_path VARCHAR(255);

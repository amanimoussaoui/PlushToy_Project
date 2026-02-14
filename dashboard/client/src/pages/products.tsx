import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, Package } from "lucide-react";

interface Product {
  id?: number;
  name: string;
  price: string;
  weight: string;
  color: string;
  material: string;
  description?: string;
  imagePath?: string;
  imageUrl?: string;
}

const API_BASE_URL = 'http://localhost:8081/api';

export default function Products() {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Product>({
    name: '',
    price: '',
    weight: '',
    color: '',
    material: '',
    description: '',
    imagePath: '',
    imageUrl: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Uploader l'image
  const uploadImage = async (file: File): Promise<string | null> => {
    try {
      setUploadingImage(true);
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_BASE_URL}/upload/image`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        return data.url; // Retourne le chemin de l'image
      } else {
        toast({
          title: "Erreur",
          description: data.error || "Erreur lors de l'upload de l'image",
          variant: "destructive",
        });
        return null;
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        title: "Erreur",
        description: "Erreur lors de l'upload de l'image",
        variant: "destructive",
      });
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  // Gérer la sélection de fichier
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      
      // Créer une preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Charger les produits
  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/products/list`);
      const data = await response.json();
      
      if (data.success && data.products && data.products.products) {
        // Transformer les produits de la base de données en format local
        const transformedProducts = data.products.products.map((p: any) => ({
          id: p.id,
          name: p.name || p.title,
          price: p.price || p.regularPrice,
          weight: p.weight || '',
          color: p.color || '',
          material: p.material || '',
          description: p.description || p.body_html || '',
          imagePath: p.imagePath || '',
          imageUrl: p.imageUrl || p.imagePath || ''
        }));
        setProducts(transformedProducts);
      } else if (data.success && Array.isArray(data.products)) {
        // Format alternatif si la réponse est directement un tableau
        const transformedProducts = data.products.map((p: any) => ({
          id: p.id,
          name: p.name || p.title,
          price: p.price || p.regularPrice,
          weight: p.weight || '',
          color: p.color || '',
          material: p.material || '',
          description: p.description || ''
        }));
        setProducts(transformedProducts);
      }
    } catch (error) {
      console.error('Error loading products:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les produits depuis la base de données",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Créer ou mettre à jour un produit
  const saveProduct = async () => {
    if (!formData.name || !formData.price) {
      toast({
        title: "Erreur",
        description: "Le nom et le prix sont requis",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);

      // Uploader l'image si un fichier est sélectionné
      let imagePath = formData.imagePath;
      if (selectedFile) {
        const uploadedUrl = await uploadImage(selectedFile);
        if (uploadedUrl) {
          imagePath = uploadedUrl;
        }
      }

      const productData = {
        title: formData.name,
        description: formData.description || '',
        price: formData.price,
        weight: formData.weight || '',
        color: formData.color || '',
        material: formData.material || '',
        imagePath: imagePath || ''
      };

      let response;
      if (editingProduct && editingProduct.id) {
        // Mettre à jour un produit existant
        response = await fetch(`${API_BASE_URL}/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(productData)
        });
      } else {
        // Créer un nouveau produit
        response = await fetch(`${API_BASE_URL}/products/create`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(productData)
        });
      }

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Succès",
          description: editingProduct ? "Produit mis à jour avec succès" : "Produit créé avec succès dans la base de données",
        });
        resetForm();
        loadProducts();
      } else {
        toast({
          title: "Erreur",
          description: data.error || "Erreur lors de la sauvegarde",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error saving product:', error);
      toast({
        title: "Erreur",
        description: "Erreur lors de la sauvegarde du produit",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Supprimer un produit
  const deleteProduct = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Succès",
          description: "Produit supprimé avec succès",
        });
        loadProducts();
      } else {
        toast({
          title: "Erreur",
          description: data.error || "Erreur lors de la suppression",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({
        title: "Erreur",
        description: "Erreur lors de la suppression",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      weight: '',
      color: '',
      material: '',
      description: ''
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  // Éditer un produit
  const editProduct = (product: Product) => {
    setFormData(product);
    setEditingProduct(product);
    if (product.imageUrl) {
      setImagePreview(product.imageUrl);
    }
    setSelectedFile(null);
    setShowForm(true);
  };

  // Charger les produits au montage
  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="h-full overflow-y-auto p-6 custom-scrollbar">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-semibold text-stone-900">Gestion des Produits</h2>
            <p className="text-sm text-stone-600 mt-1">Créez et gérez vos produits Shopify</p>
          </div>
          <Button 
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="bg-stone-800 hover:bg-stone-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un produit
          </Button>
        </div>

        {/* Formulaire */}
        {showForm && (
          <Card className="border-stone-200">
            <CardHeader className="border-b border-stone-200">
              <CardTitle className="text-lg font-semibold text-stone-900">
                {editingProduct ? 'Modifier le produit' : 'Nouveau produit'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom du produit *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Teddy Bear"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Prix régulier *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="0.00"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Poids</Label>
                  <Input
                    id="weight"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    placeholder="Ex: 0.5 kg"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="color">Couleur</Label>
                  <Input
                    id="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    placeholder="Ex: Rouge, Bleu"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="material">Matériau</Label>
                  <Input
                    id="material"
                    value={formData.material}
                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                    placeholder="Ex: Coton, Polyester"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Description du produit"
                    rows={4}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="image">Image du produit</Label>
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="cursor-pointer"
                  />
                  {imagePreview && (
                    <div className="mt-4">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="max-w-xs h-48 object-cover rounded-lg border border-stone-200"
                      />
                    </div>
                  )}
                  {uploadingImage && (
                    <p className="text-sm text-stone-500 mt-2">Upload de l'image en cours...</p>
                  )}
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button 
                  onClick={saveProduct} 
                  disabled={loading || uploadingImage}
                  className="bg-stone-800 hover:bg-stone-700"
                >
                  {loading || uploadingImage ? 'Enregistrement...' : editingProduct ? 'Mettre à jour' : 'Créer'}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={resetForm}
                  disabled={loading}
                >
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Liste des produits */}
        <Card className="border-stone-200">
          <CardHeader className="border-b border-stone-200">
            <CardTitle className="text-lg font-semibold text-stone-900 flex items-center">
              <Package className="mr-2 h-5 w-5" />
              Produits ({products.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading && products.length === 0 ? (
              <div className="p-6 text-center text-stone-500">Chargement...</div>
            ) : products.length === 0 ? (
              <div className="p-6 text-center text-stone-500">
                Aucun produit. Cliquez sur "Ajouter un produit" pour commencer.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Prix</TableHead>
                      <TableHead>Poids</TableHead>
                      <TableHead>Couleur</TableHead>
                      <TableHead>Matériau</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          {product.imageUrl ? (
                            <img 
                              src={product.imageUrl} 
                              alt={product.name}
                              className="w-16 h-16 object-cover rounded border border-stone-200"
                            />
                          ) : (
                            <div className="w-16 h-16 bg-stone-100 rounded border border-stone-200 flex items-center justify-center text-stone-400 text-xs">
                              Pas d'image
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>{product.price} €</TableCell>
                        <TableCell>{product.weight || '-'}</TableCell>
                        <TableCell>{product.color || '-'}</TableCell>
                        <TableCell>{product.material || '-'}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => editProduct(product)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => product.id && deleteProduct(product.id)}
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


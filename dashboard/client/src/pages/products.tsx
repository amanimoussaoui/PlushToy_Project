import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, Package } from "lucide-react";

// 10 couleurs pastel prédéfinies
const PASTEL_COLORS = [
  { name: "Rose", value: "#FFB6C1" },
  { name: "Menthe", value: "#98FF98" },
  { name: "Lavande", value: "#E6E6FA" },
  { name: "Pêche", value: "#FFDAB9" },
  { name: "Bleu ciel", value: "#87CEEB" },
  { name: "Jaune", value: "#FFFACD" },
  { name: "Corail", value: "#FFCCCB" },
  { name: "Sauge", value: "#BCEBCB" },
  { name: "Lilas", value: "#D8BFD8" },
  { name: "Crème", value: "#FFF8DC" },
];

// Liste des matériaux
const MATERIALS = [
  "Coton",
  "Polyester",
  "Laine",
  "Soie",
  "Lin",
  "Nylon",
  "Velours",
  "Mousse",
  "Cuir",
  "Synthétique",
  "Autre",
];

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
  imagePathSide?: string;
  imageUrlSide?: string;
  imagePathBack?: string;
  imageUrlBack?: string;
  videoPath?: string;
  videoUrl?: string;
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
    imageUrl: '',
    imagePathSide: '',
    imageUrlSide: '',
    imagePathBack: '',
    imageUrlBack: '',
    videoPath: '',
    videoUrl: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileSide, setSelectedFileSide] = useState<File | null>(null);
  const [selectedFileBack, setSelectedFileBack] = useState<File | null>(null);
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imagePreviewSide, setImagePreviewSide] = useState<string | null>(null);
  const [imagePreviewBack, setImagePreviewBack] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);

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

  // Uploader la vidéo
  const uploadVideo = async (file: File): Promise<string | null> => {
    try {
      setUploadingVideo(true);
      const fd = new FormData();
      fd.append('file', file);

      const response = await fetch(`${API_BASE_URL}/upload/video`, {
        method: 'POST',
        body: fd
      });

      const data = await response.json();

      if (data.success) {
        return data.url;
      } else {
        toast({
          title: "Erreur",
          description: data.error || "Erreur lors de l'upload de la vidéo",
          variant: "destructive",
        });
        return null;
      }
    } catch (error) {
      console.error('Error uploading video:', error);
      toast({
        title: "Erreur",
        description: "Erreur lors de l'upload de la vidéo",
        variant: "destructive",
      });
      return null;
    } finally {
      setUploadingVideo(false);
    }
  };

  // Gérer la sélection d'images (face, profil, arrière)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'face' | 'side' | 'back') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === 'face') {
          setSelectedFile(file);
          setImagePreview(result);
        } else if (type === 'side') {
          setSelectedFileSide(file);
          setImagePreviewSide(result);
        } else {
          setSelectedFileBack(file);
          setImagePreviewBack(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Gérer la sélection de vidéo
  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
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
          imageUrl: p.imageUrl || p.imagePath || '',
          imagePathSide: p.imagePathSide || '',
          imageUrlSide: p.imageUrlSide || p.imagePathSide || '',
          imagePathBack: p.imagePathBack || '',
          imageUrlBack: p.imageUrlBack || p.imagePathBack || '',
          videoPath: p.videoPath || '',
          videoUrl: p.videoUrl || p.videoPath || ''
        }));
        setProducts(transformedProducts);
      } else if (data.success && Array.isArray(data.products)) {
        // Format alternatif si la réponse est directement un tableau
        const transformedProducts = data.products.map((p: any) => {
          const imgPath = p.imagePath || (p.imageUrl ? String(p.imageUrl).replace(/^https?:\/\/[^/]+/, '') : '');
          const imgPathSide = p.imagePathSide || (p.imageUrlSide ? String(p.imageUrlSide).replace(/^https?:\/\/[^/]+/, '') : '');
          const imgPathBack = p.imagePathBack || (p.imageUrlBack ? String(p.imageUrlBack).replace(/^https?:\/\/[^/]+/, '') : '');
          return {
            id: p.id,
            name: p.name || p.title,
            price: p.price || p.regularPrice,
            weight: p.weight || '',
            color: p.color || '',
            material: p.material || '',
            description: p.description || '',
            imagePath: imgPath,
            imageUrl: p.imageUrl || p.imagePath || '',
            imagePathSide: imgPathSide,
            imageUrlSide: p.imageUrlSide || p.imagePathSide || '',
            imagePathBack: imgPathBack,
            imageUrlBack: p.imageUrlBack || p.imagePathBack || '',
            videoPath: p.videoPath || '',
            videoUrl: p.videoUrl || p.videoPath || ''
          };
        });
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

      // Uploader les 3 images si des fichiers sont sélectionnés
      let imagePath = formData.imagePath || '';
      let imagePathSide = formData.imagePathSide || '';
      let imagePathBack = formData.imagePathBack || '';
      if (selectedFile) {
        const uploadedUrl = await uploadImage(selectedFile);
        if (uploadedUrl) {
          imagePath = uploadedUrl;
        } else {
          toast({ title: "Erreur", description: "Échec de l'upload de l'image face", variant: "destructive" });
          setLoading(false);
          return;
        }
      }
      if (selectedFileSide) {
        const uploadedUrl = await uploadImage(selectedFileSide);
        if (uploadedUrl) {
          imagePathSide = uploadedUrl;
        } else {
          toast({ title: "Erreur", description: "Échec de l'upload de l'image profil", variant: "destructive" });
          setLoading(false);
          return;
        }
      }
      if (selectedFileBack) {
        const uploadedUrl = await uploadImage(selectedFileBack);
        if (uploadedUrl) {
          imagePathBack = uploadedUrl;
        } else {
          toast({ title: "Erreur", description: "Échec de l'upload de l'image arrière", variant: "destructive" });
          setLoading(false);
          return;
        }
      }

      // Uploader la vidéo si un fichier est sélectionné
      let videoPath = formData.videoPath || '';
      if (selectedVideoFile) {
        const uploadedUrl = await uploadVideo(selectedVideoFile);
        if (uploadedUrl) videoPath = uploadedUrl;
      }

      const productData = {
        title: formData.name,
        description: formData.description || '',
        price: formData.price,
        weight: formData.weight || '',
        color: formData.color || '',
        material: formData.material || '',
        imagePath: imagePath ?? '',
        imagePathSide: imagePathSide ?? '',
        imagePathBack: imagePathBack ?? '',
        videoPath: videoPath ?? ''
      };

      let response;
      if (editingProduct && editingProduct.id) {
        response = await fetch(`${API_BASE_URL}/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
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
      const errMsg = (error as Error)?.message ?? '';
      const msg = errMsg.includes('fetch') || errMsg.includes('Failed')
        ? "Impossible de contacter le serveur. Vérifiez que le backend est démarré sur http://localhost:8081"
        : "Erreur lors de la sauvegarde du produit";
      toast({
        title: "Erreur",
        description: msg,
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
      description: '',
      imagePath: '',
      imageUrl: '',
      imagePathSide: '',
      imageUrlSide: '',
      imagePathBack: '',
      imageUrlBack: '',
      videoPath: '',
      videoUrl: ''
    });
    setSelectedFile(null);
    setSelectedFileSide(null);
    setSelectedFileBack(null);
    setSelectedVideoFile(null);
    setImagePreview(null);
    setImagePreviewSide(null);
    setImagePreviewBack(null);
    setVideoPreview(null);
    setEditingProduct(null);
    setShowForm(false);
  };

  // Toggle une couleur (sélection multiple)
  const toggleColor = (colorName: string) => {
    const colors = formData.color ? formData.color.split(",").map((c) => c.trim()).filter(Boolean) : [];
    const idx = colors.indexOf(colorName);
    if (idx >= 0) {
      colors.splice(idx, 1);
    } else {
      colors.push(colorName);
    }
    setFormData({ ...formData, color: colors.join(", ") });
  };

  // Vérifier si une couleur est sélectionnée
  const isColorSelected = (colorName: string) => {
    const colors = formData.color ? formData.color.split(",").map((c) => c.trim()) : [];
    return colors.includes(colorName);
  };

  // Éditer un produit
  const editProduct = (product: Product) => {
    setFormData(product);
    setEditingProduct(product);
    if (product.imageUrl) setImagePreview(product.imageUrl);
    if (product.imageUrlSide) setImagePreviewSide(product.imageUrlSide);
    if (product.imageUrlBack) setImagePreviewBack(product.imageUrlBack);
    if (product.videoUrl) setVideoPreview(product.videoUrl);
    setSelectedFile(null);
    setSelectedFileSide(null);
    setSelectedFileBack(null);
    setSelectedVideoFile(null);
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
                  <Label htmlFor="price">Prix (dinars) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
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
                  <Label>Couleurs (pastel) – sélection multiple</Label>
                  <div className="flex flex-wrap gap-2">
                    {PASTEL_COLORS.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => toggleColor(c.name)}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          isColorSelected(c.name)
                            ? "border-stone-800 scale-110 ring-2 ring-stone-300"
                            : "border-transparent hover:scale-105"
                        }`}
                        style={{ backgroundColor: c.value }}
                        title={c.name}
                      />
                    ))}
                  </div>
                  {formData.color && (
                    <p className="text-xs text-stone-500">
                      Sélectionnées : {formData.color}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="material">Matériau</Label>
                  <select
                    id="material"
                    value={formData.material || ""}
                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">-- Choisir un matériau --</option>
                    {MATERIALS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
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
                  <Label>Photos du produit (3 vues)</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="image-face" className="text-xs font-medium text-stone-600">1. Face</Label>
                      <Input
                        id="image-face"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'face')}
                        className="cursor-pointer"
                      />
                      {(imagePreview || formData.imageUrl) && (
                        <img src={imagePreview || formData.imageUrl} alt="Face" className="mt-2 w-full h-32 object-cover rounded-lg border border-stone-200" />
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="image-side" className="text-xs font-medium text-stone-600">2. Profil</Label>
                      <Input
                        id="image-side"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'side')}
                        className="cursor-pointer"
                      />
                      {(imagePreviewSide || formData.imageUrlSide) && (
                        <img src={imagePreviewSide || formData.imageUrlSide} alt="Profil" className="mt-2 w-full h-32 object-cover rounded-lg border border-stone-200" />
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="image-back" className="text-xs font-medium text-stone-600">3. Arrière</Label>
                      <Input
                        id="image-back"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'back')}
                        className="cursor-pointer"
                      />
                      {(imagePreviewBack || formData.imageUrlBack) && (
                        <img src={imagePreviewBack || formData.imageUrlBack} alt="Arrière" className="mt-2 w-full h-32 object-cover rounded-lg border border-stone-200" />
                      )}
                    </div>
                  </div>
                  {uploadingImage && (
                    <p className="text-sm text-stone-500 mt-2">Upload des images en cours...</p>
                  )}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="video">Vidéo du produit</Label>
                  <Input
                    id="video"
                    type="file"
                    accept="video/*"
                    onChange={handleVideoFileChange}
                    className="cursor-pointer"
                  />
                  {videoPreview && (
                    <div className="mt-4">
                      <video
                        src={videoPreview}
                        controls
                        className="max-w-md max-h-48 rounded-lg border border-stone-200"
                      />
                    </div>
                  )}
                  {uploadingVideo && (
                    <p className="text-sm text-stone-500 mt-2">Upload de la vidéo en cours...</p>
                  )}
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button 
                  onClick={saveProduct} 
                  disabled={loading || uploadingImage || uploadingVideo}
                  className="bg-stone-800 hover:bg-stone-700"
                >
                  {loading || uploadingImage || uploadingVideo ? 'Enregistrement...' : editingProduct ? 'Mettre à jour' : 'Créer'}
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
                        <TableCell>{product.price} DT</TableCell>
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


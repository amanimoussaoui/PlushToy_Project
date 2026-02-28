import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = "http://localhost:8081/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.success !== false) {
        setMessage(
          "Si un compte existe avec cet email, un lien de réinitialisation a été envoyé. (En développement, le lien est également affiché dans les logs du backend.)"
        );
      } else {
        setError(data.error || "Erreur lors de la demande de réinitialisation.");
      }
    } catch (err) {
      setError("Impossible de contacter le serveur. Vérifiez que le backend (8081) est démarré.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <Card className="shadow-lg border border-gray-200">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-3xl font-bold text-gray-900">Forgot password</CardTitle>
            <p className="text-sm text-gray-600">
              Entrez votre adresse email pour recevoir un lien de réinitialisation.
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-normal text-gray-700">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="vous@example.com"
                />
              </div>

              {message && <p className="text-sm text-green-600">{message}</p>}
              {error && <p className="text-sm text-red-600">{error}</p>}

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? "Envoi en cours..." : "Envoyer le lien"}
              </Button>
            </form>

            <div className="flex justify-between mt-4 text-sm text-gray-600">
              <button
                type="button"
                onClick={() => navigate("/auth/sign-in")}
                className="text-primary-600 hover:text-primary-700"
              >
                Retour à la connexion
              </button>
              <button
                type="button"
                onClick={() => navigate("/auth/sign-up")}
                className="text-primary-600 hover:text-primary-700"
              >
                Créer un compte
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


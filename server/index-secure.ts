import express, { Request, Response, NextFunction } from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Serveur Express Sécurisé pour Bahia Fast Food
 * Inclut les meilleures pratiques de sécurité HTTP
 */
async function startServer() {
  const app = express();
  const server = createServer(app);

  // ============ MIDDLEWARE DE SÉCURITÉ ============

  // 1. En-têtes de sécurité HTTP
  app.use((req: Request, res: Response, next: NextFunction) => {
    // Prévient le clickjacking
    res.setHeader("X-Frame-Options", "DENY");

    // Prévient le MIME sniffing
    res.setHeader("X-Content-Type-Options", "nosniff");

    // Active la protection XSS du navigateur
    res.setHeader("X-XSS-Protection", "1; mode=block");

    // Politique de sécurité du contenu (CSP)
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; " +
      "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; " +
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
      "font-src 'self' https://fonts.gstatic.com; " +
      "img-src 'self' data: https:; " +
      "frame-src 'self' https://www.google.com; " +
      "connect-src 'self' https:; " +
      "frame-ancestors 'none';"
    );

    // Politique de référence
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

    // Permissions Policy (anciennement Feature Policy)
    res.setHeader(
      "Permissions-Policy",
      "geolocation=(), microphone=(), camera=(), payment=()"
    );

    // HSTS (HTTP Strict Transport Security) - en production uniquement
    if (process.env.NODE_ENV === "production") {
      res.setHeader(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains; preload"
      );
    }

    next();
  });

  // 2. Limite la taille des requêtes
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ limit: "1mb", extended: false }));

  // 3. Rate limiting simple (en production, utiliser un vrai middleware comme express-rate-limit)
  const requestCounts = new Map<string, { count: number; resetTime: number }>();
  const RATE_LIMIT_WINDOW = 60000; // 1 minute
  const RATE_LIMIT_MAX_REQUESTS = 100; // 100 requêtes par minute

  app.use((req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || "unknown";
    const now = Date.now();
    const record = requestCounts.get(ip);

    if (record && now < record.resetTime) {
      if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
        res.status(429).json({ error: "Trop de requêtes. Veuillez réessayer plus tard." });
        return;
      }
      record.count++;
    } else {
      requestCounts.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    }

    next();
  });

  // 4. Nettoyage des en-têtes sensibles
  app.use((req: Request, res: Response, next: NextFunction) => {
    // Supprime les en-têtes qui révèlent la technologie
    res.removeHeader("X-Powered-By");
    res.setHeader("Server", "Web Server");

    next();
  });

  // 5. Validation des chemins d'accès (prévention de la traversée de répertoires)
  const validatePath = (filePath: string): boolean => {
    const normalizedPath = path.normalize(filePath);
    const staticPath = process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

    return normalizedPath.startsWith(staticPath);
  };

  // ============ CONFIGURATION DU SERVEUR STATIQUE ============

  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  // Sert les fichiers statiques avec validation
  app.use(express.static(staticPath, {
    maxAge: "1d", // Cache les fichiers statiques pendant 1 jour
    etag: false, // Désactive les ETags pour éviter les fuites d'informations
    dotfiles: "deny", // Refuse l'accès aux fichiers commençant par un point
    index: false // Désactive l'index automatique
  }));

  // ============ ROUTES ============

  // Route pour les fichiers statiques avec validation
  app.get("/:filename", (req: Request, res: Response) => {
    const filename = req.params.filename;

    // Valide le nom du fichier
    if (!/^[\w\-\.]+$/.test(filename)) {
      res.status(400).json({ error: "Nom de fichier invalide" });
      return;
    }

    const filePath = path.join(staticPath, filename);

    // Valide le chemin pour prévenir la traversée de répertoires
    if (!validatePath(filePath)) {
      res.status(403).json({ error: "Accès refusé" });
      return;
    }

    res.sendFile(filePath, (err) => {
      if (err) {
        res.status(404).json({ error: "Fichier non trouvé" });
      }
    });
  });

  // Gestion du routage côté client (SPA)
  app.get("*", (req: Request, res: Response) => {
    const indexPath = path.join(staticPath, "index.html");

    // Valide le chemin
    if (!validatePath(indexPath)) {
      res.status(403).json({ error: "Accès refusé" });
      return;
    }

    res.sendFile(indexPath, (err) => {
      if (err) {
        res.status(500).json({ error: "Erreur serveur" });
      }
    });
  });

  // ============ GESTION DES ERREURS ============

  // Middleware de gestion des erreurs
  app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error("Erreur serveur:", err);

    // Ne révèle pas les détails de l'erreur en production
    const message = process.env.NODE_ENV === "production"
      ? "Erreur serveur interne"
      : err.message;

    res.status(err.status || 500).json({ error: message });
  });

  // ============ DÉMARRAGE DU SERVEUR ============

  const port = parseInt(process.env.PORT || "3000", 10);
  const host = process.env.HOST || "0.0.0.0";

  server.listen(port, host, () => {
    console.log(`[${new Date().toISOString()}] Serveur sécurisé en cours d'exécution sur http://${host}:${port}/`);
    console.log(`Environnement: ${process.env.NODE_ENV || "development"}`);
  });

  // Gestion des signaux de fermeture
  process.on("SIGTERM", () => {
    console.log("SIGTERM reçu. Fermeture du serveur...");
    server.close(() => {
      console.log("Serveur fermé");
      process.exit(0);
    });
  });

  process.on("SIGINT", () => {
    console.log("SIGINT reçu. Fermeture du serveur...");
    server.close(() => {
      console.log("Serveur fermé");
      process.exit(0);
    });
  });
}

startServer().catch((error) => {
  console.error("Erreur au démarrage du serveur:", error);
  process.exit(1);
});

# Uber-Drive Boilerplate — Enhanced (MVP+)
Contenu:
- Backend NestJS minimal (TypeORM/Postgres) avec:
  - Auth JWT (register/login)
  - Stripe PaymentIntent endpoint (stub) + webhook handler skeleton
  - Simple matching endpoint (simule chauffeurs et assigne le meilleur)
  - WebSocket realtime gateway pour positions
  - Seed script pour données de dev (pricing + drivers)
- docker-compose.yml (Postgres)
- sql/schema.sql (optionnel)
- .env.sample

## Démarrage rapide (dev)
1. Dézippe le repo
2. Copier `.env.sample` → `.env` et remplir STRIPE_SECRET si possible
3. `docker-compose up -d` pour Postgres
4. `npm install`
5. `npm run seed` (crée règles pricing & chauffeurs de test)
6. `npm run start:dev`
7. Endpoints utiles:
   - POST /api/auth/register {phone,password}
   - POST /api/auth/login {phone,password} -> { token }
   - POST /api/rides/estimate { pickup:{lat,lng}, dropoff:{lat,lng} }
   - POST /api/rides/request { pickup, dropoff, category, payment_method_id }
   - POST /api/payments/create-intent { rideId, amount }
   - POST /api/match/find-driver { pickup, category } -> driver assigned (simulé)
   - WS namespace: ws://localhost:3000/realtime, emit 'position' events to broadcast

## Notes de sécurité & production
- Garder STRIPE_SECRET, JWT_SECRET, DB creds en variables d'env (KMS/Secrets manager en prod)
- Compléter la vérification KYC, SCA (3DS2), et la persistance des intents Stripe.
- Ce projet est un point de départ — hardening nécessaire avant production.



## Client web (React)

Client minimal dans `/client`. Pour démarrer:

```
cd client
npm install
npm start
```

Le client appelle l'API backend sur http://localhost:3000/api

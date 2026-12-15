# Remote Jobs · W11-D1

Esercizio W11-D1: Redux con Redux Toolkit. Le aziende preferite sono nello store, le offerte restano nello stato dei componenti.

- **Passo 1** `src/redux/favouritesReducer.handwritten.js`: reducer, action type e action creator scritti a mano (come nella slide "Esempio reducer"). Non è collegato allo store: serve per il confronto.
- **Passo 2** `src/redux/favouritesSlice.js`: la stessa logica con `createSlice` (Immer, action type `favourites/…` generati).
- `src/redux/store.js`: `configureStore({ reducer: { favourites } })`; il `Provider` è in `main.jsx`.
- I componenti leggono con `useSelector` e scrivono con `dispatch(addFavourite(nome))`.
- `CompanySearchResults` dipende da `companyName` (`useParams`): cambiando azienda la lista si ricarica.

## Requisiti

Node.js 22.22 o superiore (consigliato Node 24 LTS).

## Avvio

```bash
npm install
npm run dev
```

## Script

- `npm run dev`: server di sviluppo su http://localhost:5173
- `npm run build`: build di produzione in `dist/`
- `npm run preview`: anteprima della build
- `npm run lint`: controllo del codice con oxlint (regole degli hook incluse)

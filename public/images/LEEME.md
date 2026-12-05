# 📸 Fotos de Hannah

Coloca aquí las fotografías y luego agrégalas en
`src/config/invitation.ts` → array `photos`.

## Nombres recomendados

| Uso | Archivo | Detalle |
|---|---|---|
| Foto principal (sobre pokébola) | `hannah-hero.jpg` | Vertical |
| Galería | `hannah-01.jpg` … `hannah-06.jpg` | Mezcla verticales y cuadradas |
| Vista previa WhatsApp | `og-cover.jpg` | 1200×630 px |

## Luego en `src/config/invitation.ts`:

```ts
photos: [
  { src: "/images/hannah-01.jpg", alt: "Hannah" },
  { src: "/images/hannah-02.jpg", alt: "Hannah" },
],
```

## Formato

- JPG (más liviano que PNG para fotos)
- Máximo ~300 KB por imagen (comprimir con tinypng.com si pesan más)

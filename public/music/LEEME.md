# 🎵 Música de la invitación (opcional)

Si prefieres un MP3 local en vez de YouTube:

1. Coloca aquí el archivo: `invitation.mp3`
2. En `src/config/invitation.ts`:

```ts
music: {
  enabled: true,
  youtubeVideoId: "", // vacío → usaría MP3 local
  // (también puedes dejar youtubeVideoId configurado como fallback)
},
```

La música empieza al pulsar "Abrir invitación" (tras interacción del usuario,
como exigen los navegadores móviles).

## Recomendaciones

- MP3, 128 kbps
- Duración ideal: 1–3 minutos
- Peso máximo: ~2 MB

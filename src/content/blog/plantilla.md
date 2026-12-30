---
title: Plantilla de artículo
description: Borrador de referencia con los elementos que admite un artículo. No se publica mientras draft sea true.
pubDate: 2026-12-30
tags: [plantilla]
draft: true
---

Este archivo sirve de base para escribir un artículo. Cópialo con otro nombre en `src/content/blog/`, cambia los datos de la cabecera y pon `draft: false` cuando esté listo. El nombre del archivo es la dirección del artículo: `mi-articulo.md` queda en `/blog/mi-articulo`.

## Texto

Un párrafo normal con **negrita**, _cursiva_, `código en línea` y un enlace a la [documentación de Astro](https://docs.astro.build).

> Una cita ocupa su propio bloque.

## Listas

- Un elemento
- Otro elemento
  - Un elemento anidado

1. Primer paso
2. Segundo paso

## Código

```ts
interface Post {
  title: string;
  pubDate: Date;
}

const byNewest = (a: Post, b: Post) =>
  b.pubDate.valueOf() - a.pubDate.valueOf();
```

```bash
pnpm dev
```

### Tabla

| Campo         | Obligatorio | Uso                              |
| ------------- | ----------- | -------------------------------- |
| `title`       | Sí          | Título del artículo              |
| `description` | Sí          | Resumen para la lista y el feed  |
| `pubDate`     | Sí          | Fecha de publicación             |
| `updatedDate` | No          | Fecha de la última actualización |
| `tags`        | No          | Etiquetas                        |
| `draft`       | No          | `true` lo oculta en producción   |

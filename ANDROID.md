# APK Bingo Musical de Animales — versión autónoma

La APK contiene todos los audios, imágenes y datos. Internet solo es
necesario al iniciar para validar la licencia. Una vez validada, se
puede jugar offline durante esa sesión.

## Datos de la app

- **Nombre:** Bingo Musical de Animales
- **App ID:** `com.amivida.bingomusical`
- **Orientación:** horizontal (sensorLandscape)
- **Pantalla completa:** sí

## Dos builds distintas

| Comando | Salida | Para qué |
| --- | --- | --- |
| `npm run build` | `dist/client` + `dist/server` (TanStack Start + nitro) | Web online con SSR (deploy Lovable) |
| `npm run build:android` | `dist/` con `index.html` (SPA estática) | APK Capacitor |

La web y la APK no se pisan: usan dos configs Vite distintas
(`vite.config.ts` para SSR y `vite.capacitor.config.ts` para SPA).

> Importante: ejecuta `npm run build:android` antes de cada
> `npx cap sync android`. No uses `npm run build` para la APK —
> ese genera un bundle SSR sin `index.html` y Capacitor falla con
> *"The web assets directory must contain an index.html file."*

## Generar el APK

```bash
npm install
npm run build:android         # genera dist/ con index.html y assets
npx cap add android           # solo la primera vez
npx cap sync android          # copia dist/ y plugins al proyecto Android
npx cap open android          # abre Android Studio
```

En Android Studio: `Build > Build Bundle(s) / APK(s) > Build APK(s)`.

Tras cualquier cambio de código:

```bash
npm run build:android && npx cap sync android
```

## Orientación horizontal y pantalla completa

Tras el primer `npx cap add android`, edita
`android/app/src/main/AndroidManifest.xml` y en la `<activity>` principal:

```xml
android:screenOrientation="sensorLandscape"
android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation"
```

Para pantalla completa, en `MainActivity.java`:

```java
WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
```

## Licencia

Sistema modular en `src/lib/license/`. Por defecto usa
`DemoLicenseProvider` (clave de demo: `DEMO-2026`). Para producción,
sustituye `defaultProvider` en `src/lib/license/provider.ts` por
`RemoteLicenseProvider` apuntando a tu endpoint.

## Web

`npm run build` y la deploy web siguen funcionando como antes (SSR
con TanStack Start). La preparación Android es independiente.

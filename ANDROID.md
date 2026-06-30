# APK Bingo Musical de Animales — versión autónoma

La APK contiene todos los audios, imágenes y datos. Internet solo es
necesario al iniciar para validar la licencia. Una vez validada, se
puede jugar offline durante esa sesión. Al cerrar y reabrir la app,
se vuelve a pedir validación.

## Datos de la app

- **Nombre:** Bingo Musical de Animales
- **App ID:** `com.amivida.bingomusical`
- **Orientación:** horizontal (sensorLandscape)
- **Pantalla completa:** sí

## Generar el APK (en tu máquina local con Android Studio)

```bash
npm install
npm run build                 # genera la carpeta dist/ con la app
npx cap add android           # solo la primera vez
npx cap sync android          # copia dist/ y plugins al proyecto Android
npx cap open android          # abre Android Studio
```

En Android Studio: `Build > Build Bundle(s) / APK(s) > Build APK(s)`.

Tras cualquier cambio de código: `npm run build && npx cap sync android`.

> Si tu `npm run build` emite el cliente en `dist/client` en vez de
> `dist`, ajusta `webDir` en `capacitor.config.ts`.

## Orientación horizontal y pantalla completa

Después del primer `npx cap add android`, edita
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

Pantalla de activación en `src/components/LicenseGate.tsx`:

- Pide una clave al abrir la app.
- Valida online contra `VITE_LICENSE_ENDPOINT` (si está configurado).
- Sin endpoint configurado: acepta cualquier clave de 4+ caracteres
  o la clave de demostración `DEMO-2026`.
- Si la validación es correcta, guarda el estado en `sessionStorage`
  y permite jugar offline el resto de la sesión.
- Sin Internet al validar: muestra
  *"Se necesita Internet para validar la licencia al iniciar la
  aplicación."*

Para conectar al endpoint real más adelante, define
`VITE_LICENSE_ENDPOINT` antes del build. El endpoint debe aceptar
`POST { key }` y responder `{ valid: true | false }`.

## Web

La versión web sigue funcionando igual. Capacitor solo se usa al
construir el APK.

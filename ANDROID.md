# APK de prueba — Bingo Musical de Animales

Primera versión de la app Android. Requiere conexión a Internet: el
WebView carga la web publicada en Lovable
(`https://animal-sound-bingo.lovable.app`).

## Datos de la app

- **Nombre:** Bingo Musical de Animales
- **App ID:** `com.amivida.bingomusical`

## Generar el proyecto Android (en tu máquina local)

Necesitas Android Studio instalado.

```bash
npm install
npm run build          # opcional en esta versión, pero recomendado
npx cap add android    # solo la primera vez
npx cap sync android
npx cap open android   # abre Android Studio para generar el APK
```

Desde Android Studio: `Build > Build Bundle(s) / APK(s) > Build APK(s)`.

Tras cambios en `capacitor.config.ts`, vuelve a ejecutar `npx cap sync android`.

## Orientación horizontal y pantalla completa

Después del primer `npx cap add android`, edita
`android/app/src/main/AndroidManifest.xml` y en la etiqueta
`<activity ...>` principal añade:

```xml
android:screenOrientation="sensorLandscape"
android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation"
```

Para pantalla completa (ocultar barras de sistema), en
`android/app/src/main/res/values/styles.xml` usa un tema con
`Theme.AppCompat.NoActionBar.FullScreen` o añade en la `MainActivity`:

```java
WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
```

(En la siguiente iteración podemos automatizarlo con un script.)

## Aviso sin conexión

Implementado en React (`src/components/OfflineBanner.tsx`). Si el
dispositivo pierde Internet, muestra a pantalla completa:

> Se necesita conexión a Internet para usar esta versión de prueba.

## Web

La versión web sigue funcionando igual: Capacitor solo se activa al
construir el APK. Los archivos añadidos (`capacitor.config.ts`,
`capacitor-web/`, `OfflineBanner.tsx`) no afectan al build web.

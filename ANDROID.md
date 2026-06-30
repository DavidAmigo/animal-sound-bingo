# APK Bingo Musical de Animales — versión autónoma

La APK contiene todos los audios, imágenes y datos. Internet solo es
necesario al iniciar para validar la licencia. Una vez validada, se
puede jugar offline durante esa sesión.

## Datos de la app

- **Nombre:** Bingo Musical de Animales
- **App ID:** `com.amivida.bingomusical`
- **Orientación:** horizontal (sensorLandscape)
- **Pantalla completa inmersiva:** sí (oculta barras de estado y navegación)

## Dos builds distintas

| Comando | Salida | Para qué |
| --- | --- | --- |
| `npm run build` | `dist/client` + `dist/server` (TanStack Start + nitro) | Web online con SSR (deploy Lovable) |
| `npm run build:android` | `dist/` con `index.html` (SPA estática) | APK Capacitor |

> Importante: usa `npm run build:android` antes de cada
> `npx cap sync android`. `npm run build` genera SSR sin `index.html`.

## Generar el APK

```bash
npm install
npm run build:android
npx cap add android           # solo la primera vez
npx cap sync android
npx cap open android
```

En Android Studio: `Build > Build Bundle(s) / APK(s) > Build APK(s)`.

## Configuración Android (tras el primer `npx cap add android`)

### 1. Orientación horizontal — `android/app/src/main/AndroidManifest.xml`

En la `<activity>` principal:

```xml
android:screenOrientation="sensorLandscape"
android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation"
```

### 2. Pantalla completa inmersiva (modo juego) — `MainActivity.java`

Sustituye el cuerpo de `onCreate` por:

```java
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

@Override
public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
    WindowInsetsControllerCompat ctl =
        new WindowInsetsControllerCompat(getWindow(), getWindow().getDecorView());
    ctl.hide(WindowInsetsCompat.Type.systemBars());
    ctl.setSystemBarsBehavior(
        WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
}

@Override
public void onWindowFocusChanged(boolean hasFocus) {
    super.onWindowFocusChanged(hasFocus);
    if (hasFocus) {
        WindowInsetsControllerCompat ctl =
            new WindowInsetsControllerCompat(getWindow(), getWindow().getDecorView());
        ctl.hide(WindowInsetsCompat.Type.systemBars());
    }
}
```

Esto activa el modo *immersive sticky* (estilo juego): las barras
sólo aparecen si el usuario desliza desde el borde y se vuelven a
ocultar al perder el foco.

### 3. Tras cualquier cambio de código

```bash
npm run build:android && npx cap sync android
```

## Cerrar la app

Hay un botón **"Cerrar app"** en el menú de configuración (arriba a la
derecha) y en la pantalla de licencia. Detiene audio + temporizadores y
llama a `App.exitApp()` (plugin `@capacitor/app`).

## Licencia

Sistema modular en `src/lib/license/`. Por defecto usa
`DemoLicenseProvider` (clave de demo: `DEMO-2026`). Para producción,
sustituye `defaultProvider` en `src/lib/license/provider.ts` por
`RemoteLicenseProvider` apuntando a tu endpoint.

## Web

`npm run build` y la deploy web siguen funcionando como antes (SSR
con TanStack Start). La preparación Android es independiente.

import { Settings } from "lucide-react";
import { useState } from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useLicense } from "@/lib/license/useLicense";
import { APP_INFO } from "@/lib/license/version";

/**
 * Menú de configuración accesible desde cualquier pantalla.
 *
 * Sólo se muestra cuando hay licencia activa. Permite cambiar de
 * licencia y consultar la información de la app SIN acoplarse al juego.
 */
export function SettingsMenu() {
  const { isActive, session, changeLicense } = useLicense();
  const [open, setOpen] = useState(false);

  if (!isActive) return null;

  const handleChange = async () => {
    setOpen(false);
    await changeLicense();
  };

  return (
    <div className="fixed right-3 top-3 z-[1000]">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            aria-label="Configuración"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white shadow-lg backdrop-blur-md transition hover:bg-black/60 active:scale-95"
          >
            <Settings className="h-5 w-5" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-64 p-2">
          <button
            onClick={handleChange}
            className="w-full rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-accent"
          >
            Cambiar licencia
          </button>
          <div className="my-2 border-t" />
          <div className="px-3 py-2 text-xs text-muted-foreground">
            <div className="font-semibold text-foreground">{APP_INFO.name}</div>
            <div className="mt-1">Versión {APP_INFO.version}</div>
            <div>Build {APP_INFO.build}</div>
            {session && (
              <div className="mt-2 truncate" title={session.key}>
                Licencia: <span className="font-mono">{session.key}</span>
              </div>
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

# Pokemon o Venezolano

Mini juego web estatico: muestra un nombre y debes adivinar si es un Pokemon o un nombre de la lista venezolana del juego.

## Abrir localmente

Puedes abrir `index.html` directamente en el navegador.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube `index.html`, la carpeta `static`, `.nojekyll`, `.gitignore` y este `README.md`.
3. En GitHub, entra a `Settings` > `Pages`.
4. En `Build and deployment`, elige `Deploy from a branch`.
5. Selecciona la rama `main` y la carpeta `/root`.
6. Guarda y espera a que GitHub publique el sitio.

La URL tendra esta forma:

```text
https://tu-usuario.github.io/nombre-del-repo/
```

## Ejecutar con Python, opcional

```powershell
.\iniciar.ps1
```

Luego abre:

```text
http://127.0.0.1:8000
```

Si PowerShell bloquea el script por permisos, ejecuta:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\iniciar.ps1
```

Tambien puedes instalar Python 3 desde python.org y despues correr `python app.py`.

# NODE + NPM

Instalación de node y npm
https://nodejs.org/es/download

## MAC

```
# Descarga e instala Homebrew
curl -o- https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh | bash

# Descarga e instala Node.js:
brew install node@26

# Verifica la versión de Node.js:
node -v # Debería mostrar "v26.13.1".

# Verifica versión de npm:
npm -v # Debería mostrar "11.20.0".
```

Instalar o actualizar npm en el equipo

```
npm install -g npm
```

## WINDOWS

```
# Descarga e instala fnm:
winget install Schniz.fnm

# Descarga e instala Node.js:
fnm install 26

# Verifica la versión de Node.js:
node -v # Debería mostrar "v26.13.1".

# Verifica versión de npm:
npm -v # Debería mostrar "11.20.0".
```

## Node.js server example

Each branch contains one step of the example. Follow them in numerical order to see how the server grows.

| Branch | What is inside |
| --- | --- |
| `1-primer-servidor` | A first Express server with GET and POST routes, text, HTML and JSON responses, and a 404 response. Try `/`, `/greeting`, `/portada` and `/api/product`. |
| `2-rutes-params-forms` | Adds query parameters, route parameters, request bodies and HTML forms. Try `/greeting?name=Anna`, `/products/1`, `/form` and `/convert/?euros=100`. |
| `3-static_files-api` | Serves static files from `public/` and adds a small CRUD API for `/products`. Products are stored in memory in `database.js`, so changes disappear when the server restarts. |
| `4-docker_compose-server-db` | Connects the API to PostgreSQL and adds products, users and orders. Docker Compose starts both the web server and the database; `db/init.sql` creates the tables and sample data. |
| `main` | Contains the same final example as `4-docker_compose-server-db`. |

### Run branches 1, 2 and 3

Select a branch, install its dependencies and start the development server:

```bash
git switch 1-primer-servidor  # Replace with the branch you want to use
npm install
npm run dev
```

Open <http://localhost:3000>. The `dev` command restarts the server when `index.js` changes. Press `Ctrl+C` to stop it.

### Run `main` or branch 4

With Docker running, select one of these branches and start both containers:

```bash
git switch 4-docker_compose-server-db  # You can also use main
docker compose up --build
```

Open <http://localhost:3000> or try <http://localhost:3000/products> and <http://localhost:3000/users>. Run `docker compose down` to stop the containers.

> **Disclaimer:** These are teaching materials for SMX classroom exercises. They are intentionally simple and are **not suitable for production use**.

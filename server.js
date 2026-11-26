const http = require("http");

const PORT = 3000;

const estudiantes = [
    { id: 1, nombre: "Juan Perez", carrera: "Informatica" },
    { id: 2, nombre: "Maria Gonzalez", carrera: "Contabilidad" },
    { id: 3, nombre: "Pedro Ramirez", carrera: "Administracion" },
    { id: 4, nombre: "Ana Martinez", carrera: "Informatica" },
    { id: 5, nombre: "Carlos Rodriguez", carrera: "Contabilidad" }
];

const servidor = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");

    if (req.method === "GET" && req.url === "/api/estudiantes") {

        res.writeHead(200);

        res.end(JSON.stringify({
            mensaje: "Consulta realizada correctamente",
            total: estudiantes.length,
            estudiantes: estudiantes
        }));

        return;
    }

    if (req.method === "GET" && req.url === "/api/salud") {

        res.writeHead(200);

        res.end(JSON.stringify({
            estado: "Activo",
            mensaje: "La API funciona correctamente"
        }));

        return;
    }

    res.writeHead(404);

    res.end(JSON.stringify({
        error: "Ruta no encontrada"
    }));
});

servidor.listen(PORT, () => {
    console.log(`API funcionando en http://localhost:${PORT}`);
});
// Tema claro/oscuro. Clave propia: todas tus Pages comparten localStorage.
(function () {
    const CLAVE = "musica:theme";
    const boton = document.getElementById("btn-theme");

    function aplicar(oscuro) {
        document.body.classList.toggle("dark", oscuro);
        boton.textContent = oscuro ? "☀️" : "🌙";
    }

    let guardado = null;
    try { guardado = localStorage.getItem(CLAVE); } catch (e) { /* sin almacenamiento */ }
    aplicar(guardado ? guardado === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);

    boton.addEventListener("click", function () {
        const oscuro = !document.body.classList.contains("dark");
        aplicar(oscuro);
        try { localStorage.setItem(CLAVE, oscuro ? "dark" : "light"); } catch (e) { /* no persiste */ }
    });
})();
